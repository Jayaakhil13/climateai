/* js/survival.js - Survival Tips Data and Functions */

// Complete Survival Tips Database
const survivalData = {
  tsunami: {
    name: 'Tsunami',
    icon: '🌊',
    color: '#4fc3f7',
    emergency: '⚠️ TSUNAMI WARNING: If you are near the coast and feel a strong earthquake, do not wait for official warning. EVACUATE IMMEDIATELY to high ground (at least 30 meters above sea level or 3km inland).',
    sections: [
      {
        title: 'Before Tsunami - Preparation',
        tips: [
          'Know the warning signs: Strong ground shaking, unusual ocean roar, rapid rise or fall of coastal waters',
          'Plan evacuation routes to high ground and practice them with family',
          'Prepare an emergency kit with food, water, medicine, and important documents',
          'Learn the tsunami warning signals in your area',
          'Keep a battery-powered radio to receive official updates'
        ]
      },
      {
        title: 'During Tsunami - Immediate Action',
        tips: [
          'DROP, COVER, and HOLD ON if you feel an earthquake',
          'As soon as shaking stops, EVACUATE IMMEDIATELY to high ground',
          'Do not wait for official warning - the first wave may arrive in minutes',
          'If you cannot go to high ground, climb a strong concrete building (at least 3 floors)',
          'Climb a tree if nothing else is available - every meter counts',
          'Never go to the beach to watch the tsunami'
        ]
      },
      {
        title: 'After Tsunami - Safety',
        tips: [
          'Stay away from damaged areas until authorities say it is safe',
          'Be aware of secondary hazards: fires, chemical spills, downed power lines',
          'Do not return to coastal areas until official all-clear is given',
          'Help injured people but do not move seriously injured unless in danger',
          'Listen to radio or TV for emergency information',
          'Avoid floodwater - it may contain sewage, chemicals, or debris'
        ]
      }
    ]
  },
  cyclone: {
    name: 'Cyclone / Hurricane',
    icon: '🌀',
    color: '#ffab40',
    emergency: '⚠️ CYCLONE WARNING: If you are in a coastal area, evacuate immediately if advised. If trapped on an island, move to highest ground and stay away from shore. Secure all loose objects and fill containers with fresh water.',
    sections: [
      {
        title: 'On Land - Before Cyclone',
        tips: [
          'Board up windows with plywood or shutters',
          'Bring outdoor items inside (furniture, toys, tools)',
          'Fill bathtubs and containers with clean water',
          'Keep refrigerators closed to preserve food',
          'Charge all electronic devices',
          'Identify your nearest shelter and evacuation route'
        ]
      },
      {
        title: 'On Land - During Cyclone',
        tips: [
          'Stay indoors in a small interior room without windows',
          'Take shelter in a closet, bathroom, or hallway on the lowest floor',
          'Lie on the floor under a sturdy table or mattress',
          'Stay away from windows, skylights, and glass doors',
          'Do not go outside during the calm eye of the storm',
          'Listen to battery-powered radio for updates'
        ]
      },
      {
        title: 'On Island - Survival',
        tips: [
          'Find the highest ground possible (coral ridge, hill, or sturdy structure)',
          'Stay away from the shore - storm surge kills more people than wind',
          'Create SOS signs using rocks or debris on the beach',
          'Collect fresh water from rain or coconuts',
          'Build a shelter using palm fronds and driftwood',
          'Signal for rescue using mirrors, bright clothing, or fire at night'
        ]
      },
      {
        title: 'On Boat - Emergency',
        tips: [
          'Head to deeper water away from shore',
          'Secure all loose items and put on life jackets',
          'Drop anchor in deep water if possible',
          'Stay below deck during the worst winds',
          'If boat capsizes, stay with the boat - it is easier to spot',
          'Use VHF radio or EPIRB to call for help'
        ]
      }
    ]
  },
  flood: {
    name: 'Flood',
    icon: '🌊',
    color: '#29b6f6',
    emergency: '⚠️ FLASH FLOOD WARNING: Move to higher ground immediately. Never walk or drive through floodwater - 6 inches of moving water can knock you down, 12 inches can float a car.',
    sections: [
      {
        title: 'Before Flood',
        tips: [
          'Know your area\'s flood risk and elevation',
          'Prepare sandbags to divert water away from home',
          'Keep important documents in waterproof containers',
          'Elevate electrical appliances and valuables',
          'Plan multiple evacuation routes',
          'Learn the difference between Flood Watch (possible) and Flood Warning (occurring)'
        ]
      },
      {
        title: 'During Flash Flood',
        tips: [
          'Move to higher ground IMMEDIATELY - do not wait',
          'Never walk through moving water - 6 inches can sweep you away',
          'Never drive through flooded roads - Turn Around, Don\'t Drown',
          'If your car stalls, abandon it and climb to higher ground',
          'Avoid bridges over fast-moving water',
          'Stay away from drainage ditches and culverts'
        ]
      },
      {
        title: 'Vehicle in Flood',
        tips: [
          'If water rises around your car, abandon it immediately',
          'Climb onto the roof of the car if water is rising',
          'If swept away, roll down window or break glass to escape',
          'Use headrest to break side windows if needed',
          'Swim upstream to avoid being trapped under vehicle',
          'Signal for help from the highest point available'
        ]
      },
      {
        title: 'After Flood',
        tips: [
          'Do not return home until authorities say it is safe',
          'Avoid floodwater - it may be contaminated with sewage and chemicals',
          'Watch for downed power lines and report them',
          'Do not use gas appliances until inspected',
          'Throw away food that touched floodwater',
          'Clean and disinfect everything that got wet'
        ]
      }
    ]
  },
  earthquake: {
    name: 'Earthquake',
    icon: '🌋',
    color: '#ff6e40',
    emergency: '⚠️ EARTHQUAKE: DROP, COVER, and HOLD ON. If indoors, stay there. If outdoors, move away from buildings. If in a vehicle, pull over and stop.',
    sections: [
      {
        title: 'Drop, Cover, Hold On - During Earthquake',
        tips: [
          'DROP to your hands and knees - prevents you from being knocked over',
          'COVER your head and neck under a sturdy table or desk',
          'HOLD ON to your shelter until shaking stops',
          'If no shelter, cover your head with arms and crouch against an interior wall',
          'Stay away from windows, mirrors, and hanging objects',
          'Do not run outside while shaking - falling debris is dangerous'
        ]
      },
      {
        title: 'If Outdoors',
        tips: [
          'Move to an open area away from buildings, trees, and power lines',
          'DROP to the ground and cover your head',
          'Stay away from streetlights and utility wires',
          'If near cliffs or hills, watch for landslides',
          'Get to high ground if near coast - tsunami possible'
        ]
      },
      {
        title: 'If in a Vehicle',
        tips: [
          'Pull over to a clear spot away from bridges and overpasses',
          'Stop and stay in the vehicle with seatbelt fastened',
          'Do not stop under buildings, trees, or power lines',
          'After shaking stops, drive carefully avoiding damaged roads',
          'Listen to radio for emergency information'
        ]
      },
      {
        title: 'After Earthquake',
        tips: [
          'Expect aftershocks - they can be as strong as the main quake',
          'Check yourself and others for injuries',
          'Put on sturdy shoes to protect from broken glass',
          'Check for gas leaks and electrical damage',
          'Do not use elevators',
          'If trapped, tap on pipes or walls - shout only as last resort'
        ]
      }
    ]
  },
  wildfire: {
    name: 'Wildfire',
    icon: '🔥',
    color: '#ff5252',
    emergency: '🔥 WILDFIRE WARNING: Evacuate immediately if advised. Cover your nose with a wet cloth. Stay low to the ground. If trapped, move to already burned area if possible.',
    sections: [
      {
        title: 'Before Wildfire',
        tips: [
          'Create a defensible space around your home (30-100 feet clearance)',
          'Remove dead vegetation and flammable plants',
          'Keep gutters and roof clear of leaves and debris',
          'Prepare a go-bag with important documents, medications, and clothes',
          'Know multiple evacuation routes',
          'Sign up for local emergency alerts'
        ]
      },
      {
        title: 'During Wildfire - Evacuation',
        tips: [
          'Evacuate immediately when told - do not wait',
          'Wear protective clothing: long pants, long sleeves, gloves, and goggles',
          'Cover your nose and mouth with a wet cloth',
          'Stay low to the ground where air is cleaner',
          'Take your emergency go-bag and important documents',
          'Close all windows and doors before leaving'
        ]
      },
      {
        title: 'If Trapped - Survival',
        tips: [
          'Move to an already burned area if possible - no fuel for fire',
          'Find a depression in the ground, lie face down, and cover up with soil',
          'Get into a body of water - pond, lake, or river',
          'If in a car, park away from vegetation and stay inside',
          'Cover yourself with a wool blanket (wool is flame resistant)',
          'Call 911 and give your exact location'
        ]
      },
      {
        title: 'After Wildfire',
        tips: [
          'Do not return home until authorities say it is safe',
          'Watch for hot spots that can reignite',
          'Wear a mask when cleaning ash',
          'Check for structural damage before entering',
          'Avoid downed power lines',
          'Drink only bottled water until water is declared safe'
        ]
      }
    ]
  },
  heatwave: {
    name: 'Extreme Heat',
    icon: '🥵',
    color: '#ffab40',
    emergency: '🔥 HEAT ADVISORY: Stay hydrated (1 cup of water every 15-20 minutes). Never leave children or pets in parked cars. Watch for heat exhaustion symptoms: heavy sweating, weakness, cold clammy skin.',
    sections: [
      {
        title: 'Heat Stroke - Recognition & First Aid',
        tips: [
          'Symptoms: High body temperature (103°F+), hot red skin, rapid pulse, confusion, unconsciousness',
          'Call emergency services immediately - heat stroke is life-threatening',
          'Move person to a cool, shaded area',
          'Cool rapidly with cold water bath, ice packs, or wet cloths',
          'Do not give fluids if unconscious',
          'Do not use fever-reducing medications - they don\'t work for heat stroke'
        ]
      },
      {
        title: 'Heat Exhaustion - Treatment',
        tips: [
          'Symptoms: Heavy sweating, cold pale skin, nausea, headache, weakness',
          'Move to air-conditioned or shaded area',
          'Drink cool water or sports drinks slowly',
          'Take a cool shower or bath',
          'Remove tight or heavy clothing',
          'Lie down and rest - if symptoms worsen, seek medical help'
        ]
      },
      {
        title: 'Prevention Tips',
        tips: [
          'Stay in air-conditioned buildings as much as possible',
          'Drink plenty of water even if not thirsty',
          'Avoid alcohol, caffeine, and sugary drinks',
          'Wear lightweight, light-colored, loose-fitting clothing',
          'Limit outdoor activity to morning and evening hours',
          'Check on elderly neighbors and relatives twice daily'
        ]
      }
    ]
  },
  blizzard: {
    name: 'Blizzard / Extreme Cold',
    icon: '❄️',
    color: '#a5d8ff',
    emergency: '❄️ BLIZZARD WARNING: Stay indoors if possible. If stranded, stay in your vehicle. Layer clothing, avoid overexertion. Watch for hypothermia signs: shivering, confusion, slurred speech.',
    sections: [
      {
        title: 'Hypothermia - Recognition & First Aid',
        tips: [
          'Symptoms: Shivering, confusion, exhaustion, slurred speech, drowsiness',
          'Call for emergency help immediately',
          'Move person to warm area',
          'Remove wet clothing and replace with dry blankets',
          'Warm the center of body first - chest, neck, head, groin',
          'Do not give alcohol or caffeine',
          'Use body heat - skin-to-skin contact under blankets'
        ]
      },
      {
        title: 'Frostbite - Treatment',
        tips: [
          'Symptoms: Numbness, white or grayish-yellow skin, waxy appearance',
          'Get to warm area immediately',
          'Do not rub or massage affected area - causes tissue damage',
          'Soak in warm (not hot) water for 30-40 minutes',
          'Do not use heating pads or fire - numb skin burns easily',
          'Wrap affected area in sterile dry cloths',
          'Seek medical attention - frostbite can cause permanent damage'
        ]
      },
      {
        title: 'If Stranded in Vehicle',
        tips: [
          'Stay in your vehicle - it provides shelter',
          'Run engine for 10 minutes each hour to stay warm',
          'Keep exhaust pipe clear of snow to prevent carbon monoxide poisoning',
          'Crack a window slightly for fresh air',
          'Move your arms and legs to maintain circulation',
          'Use floor mats, seat covers, and extra clothing for insulation',
          'At night, turn on dome light to help rescuers find you'
        ]
      },
      {
        title: 'Layering Guide',
        tips: [
          'Base layer: Moisture-wicking material (wool, silk, synthetic) - NOT cotton',
          'Middle layer: Insulating material (fleece, wool, down)',
          'Outer layer: Wind and waterproof shell',
          'Wear a hat - 30% of body heat lost through head',
          'Cover mouth with scarf to warm inhaled air',
          'Wear mittens (warmer than gloves) and insulated boots'
        ]
      }
    ]
  },
  ocean: {
    name: 'Ocean Emergencies',
    icon: '🌊',
    color: '#4fc3f7',
    emergency: '🌊 RIP CURRENT: If caught, do not fight the current. Swim parallel to shore until you escape the current, then swim at an angle back to shore. Stay calm and float if tired.',
    sections: [
      {
        title: 'Rip Currents - Survival',
        tips: [
          'Do NOT try to swim directly back to shore - you will exhaust yourself',
          'Swim parallel to the shore to escape the narrow current',
          'Once out of current, swim at an angle away from it toward shore',
          'Float or tread water if you are tired - conserve energy',
          'Wave your arms and shout for help if needed',
          'Look for breaking waves - they indicate safer areas to swim'
        ]
      },
      {
        title: 'Shark Encounter',
        tips: [
          'Stay calm - sudden movements attract sharks',
          'Maintain eye contact and face the shark',
          'Slowly back away to shallower water or boat',
          'If attacked, fight back - aim for eyes, gills, or snout',
          'Do not play dead - sharks are opportunistic',
          'Leave the water quickly and calmly',
          'Avoid swimming at dawn, dusk, or night'
        ]
      },
      {
        title: 'Jellyfish Sting',
        tips: [
          'Get out of water immediately',
          'Rinse with vinegar (acetic acid) - neutralizes toxins',
          'If no vinegar, use rubbing alcohol or ammonia',
          'Do NOT rinse with fresh water - causes more venom release',
          'Do not rub area with sand or towel',
          'Remove tentacles with tweezers or gloved hand',
          'Apply heat (hot water or hot packs) for 20-45 minutes'
        ]
      },
      {
        title: 'Capsized Boat / In Water',
        tips: [
          'Stay with the boat - it is more visible than a person',
          'Climb onto the overturned hull if possible',
          'Conserve energy - float or tread water slowly',
          'Use HELP position (Heat Escape Lessening Position): cross arms, pull knees to chest',
          'Huddle with others for warmth',
          'Use signaling devices: whistle, flares, mirror, bright clothing',
          'Do not swim aimlessly - you need energy for rescue'
        ]
      }
    ]
  },
  medical: {
    name: 'Medical Emergencies',
    icon: '🚑',
    color: '#ff5252',
    emergency: '🚑 EMERGENCY: Call for help immediately. Check for responsiveness and breathing. Start CPR if unresponsive and not breathing normally. Use the DRSABCD action plan.',
    sections: [
      {
        title: 'CPR - Cardiopulmonary Resuscitation',
        tips: [
          'Check responsiveness - tap and shout',
          'Call emergency services immediately',
          'Open airway - tilt head back, lift chin',
          'Check breathing for 10 seconds - look, listen, feel',
          'Start chest compressions: 30 compressions at rate of 100-120 per minute',
          'Compression depth: 5-6cm (2-2.4 inches)',
          'Give 2 rescue breaths after 30 compressions',
          'Continue CPR until help arrives or person shows signs of life'
        ]
      },
      {
        title: 'Choking - Heimlich Maneuver',
        tips: [
          'Ask person if choking - if can speak or cough, encourage coughing',
          'If cannot speak or breathe, perform abdominal thrusts',
          'Stand behind person, wrap arms around waist',
          'Make fist with one hand, place above navel',
          'Grasp fist with other hand and thrust inward and upward',
          'Repeat until object is expelled or person becomes unconscious',
          'If unconscious, start CPR - chest compressions may dislodge object'
        ]
      },
      {
        title: 'Severe Bleeding',
        tips: [
          'Apply direct pressure with clean cloth or bandage',
          'Elevate injured limb above heart if no fracture',
          'Apply pressure bandage - wrap firmly but not too tight',
          'If bleeding continues, apply additional bandage over first',
          'Use tourniquet only as last resort for life-threatening limb bleeding',
          'Do not remove object embedded in wound',
          'Keep person warm and calm - treat for shock'
        ]
      },
      {
        title: 'Shock Treatment',
        tips: [
          'Symptoms: Pale/cold skin, rapid pulse, shallow breathing, anxiety, confusion',
          'Lay person down with feet elevated 12 inches (if no spinal/leg injury)',
          'Keep person warm with blanket or jacket',
          'Do not give food or drink - may cause choking',
          'Turn person on side if vomiting or bleeding from mouth',
          'Monitor breathing and pulse until help arrives',
          'Reassure person and keep them calm'
        ]
      },
      {
        title: 'Dehydration & Oral Rehydration',
        tips: [
          'Symptoms: Thirst, dry mouth, dark urine, headache, dizziness',
          'Drink small amounts of water frequently',
          'Oral rehydration solution: 1 liter clean water + 6 tsp sugar + 1/2 tsp salt',
          'Avoid alcohol, caffeine, and sugary drinks',
          'Eat water-rich foods: watermelon, cucumber, oranges',
          'For severe dehydration (no urination, confusion), seek medical help',
          'If vomiting, take small sips every 5-10 minutes'
        ]
      }
    ]
  },
  stranded: {
    name: 'Stranded on Island',
    icon: '🏝️',
    color: '#ffd43b',
    emergency: '🏝️ STRANDED: Stay calm and assess resources. Find fresh water first - survival rule of 3s: 3 minutes without air, 3 hours without shelter, 3 days without water, 3 weeks without food.',
    sections: [
      {
        title: 'Finding Drinking Water',
        tips: [
          'Collect rainwater in leaves, coconuts, or any container',
          'Find coconut trees - green coconuts contain drinkable water',
          'Dig a still: hole covered with plastic, weighted center collects condensation',
          'Drink from morning dew on leaves using cloth',
          'Cut open bamboo - water inside is usually safe',
          'Do NOT drink seawater - causes faster dehydration',
          'Avoid drinking urine - salt content dehydrates more'
        ]
      },
      {
        title: 'Building Shelter',
        tips: [
          'Build shelter away from shore (wind, waves, high tide)',
          'Use palm fronds, large leaves, and driftwood',
          'A-frame shelter: lean branches against horizontal support',
          'Thatch roof with overlapping leaves for waterproofing',
          'Elevate sleeping area off ground to avoid insects and moisture',
          'Face opening away from prevailing wind',
          'Use reflective materials (metal, light clothing) for sun protection'
        ]
      },
      {
        title: 'Finding Food',
        tips: [
          'Coconuts: meat and water are safe and nutritious',
          'Fish: easiest protein source - make spear or fishing line from vines',
          'Crustaceans: crabs, lobsters in tide pools',
          'Shellfish: clams, mussels on rocks - cook to kill bacteria',
          'Seaweed: safe to eat raw, rich in minerals',
          'Avoid: brightly colored fish, pufferfish, unknown berries',
          'Cook all food to kill parasites and bacteria'
        ]
      },
      {
        title: 'Signaling for Rescue',
        tips: [
          'Create SOS sign on beach using rocks, logs, or contrasting materials',
          'Three fires in triangle shape - international distress signal',
          'Use mirror or shiny object to reflect sunlight at passing ships/planes',
          'Wave bright clothing or create flags',
          'Use whistle - three blasts signals distress',
          'At night, three fires or flashing light pattern',
          'Stay visible - open beach is best location'
        ]
      }
    ]
  },
foodWater: {
  name: 'Food & Water Survival',
  icon: '🍽️',
  color: '#3fb950',
  emergency: '💧 WATER FIRST: You can survive 3 weeks without food but only 3 days without water. Prioritize finding clean water before food. Never drink untreated water from unknown sources.',
  sections: [
    {
      title: 'Water Purification Methods',
      tips: [
        'Boiling: Most reliable - boil water for 1-3 minutes (longer at high altitude)',
        'Solar still: Dig hole, place container in center, cover with plastic',
        'Charcoal filter: Layer crushed charcoal, sand, gravel in cloth',
        'Chlorine tablets: Follow package instructions',
        'Iodine: 2-4 drops per liter, wait 30 minutes',
        'Survival straws: Filter directly from water source',
        'Always filter muddy water through cloth before treatment'
      ]
    },
    {
      title: 'Edible Wild Plants',
      tips: [
        'Universal Edibility Test: Test on skin, then lips, then tongue',
        'Safe plants: Dandelions, clover, cattails, pine needles (for tea)',
        'Cattails: All parts edible - root, shoots, pollen, flower heads',
        'Avoid: Plants with milky sap, umbrella-shaped flowers, beans/seeds in pods',
        'Avoid mushrooms unless 100% certain - many deadly lookalikes',
        'Cook unknown plants - heat destroys some toxins',
        'Eat small amount first and wait several hours'
      ]
    },
    {
      title: 'Fishing Without Gear',
      tips: [
        'Make spear from sharpened stick - stand still, strike fast',
        'Create fish trap: Bottle with inverted neck or woven basket',
        'Hand fishing: Reach under rocks along riverbanks',
        'Use cloth as net: stretch between branches in narrow streams',
        'Night fishing: Fish are attracted to light, use flashlight',
        'Tidal pools: Trapped fish during low tide',
        'Poison plants: Some plants stun fish (last resort) - ensure non-toxic'
      ]
    },
    {
      title: 'Emergency Rationing',
      tips: [
        'Water rationing: Sip small amounts regularly, do not gulp',
        'Reduce activity during hottest parts of day to conserve water',
        'Food rationing: Eat small, frequent meals',
        'Prioritize carbohydrates for quick energy, fats for long-term',
        'Do not eat if no water - digestion uses body\'s water',
        'Store food in cool, dry place away from animals',
        'Rotate food supplies - eat perishable items first'
      ]
    }
  ]
},
avalanche: {
  name: 'Avalanche',
  icon: '❄️',
  color: '#a5d8ff',
  emergency: 'AVALANCHE WARNING: The mountain roars. White death thunders down. You have seconds. Discard heavy gear. Swim with the flow. Fight for the surface before the snow sets like concrete.',
  sections: [
    {
      title: 'The Moment of Thunder - Immediate Action',
      tips: [
        'The mountain speaks in a deep crack. Look up. Move sideways immediately - avalanches flow straight down, not sideways',
        'Discard everything - skis, poles, backpack. Speed is life. Heavy gear will drag you to the deep freeze',
        'Swim with desperate fury. Backstroke, freestyle, kick like the ocean is your enemy. Snow is fluid until it stops',
        'Grab a tree. If a sturdy trunk is within reach, wrap your arms and legs around it like a lover in a storm',
        'If swept away, cup your hands over your mouth. Create an air pocket. The snow will try to choke you - do not let it'
      ]
    },
    {
      title: 'Buried Alive - The Clock is Ticking',
      tips: [
        'Spit. Gravity tells you which way is up. Let saliva drip from your mouth - it falls toward the surface',
        'Dig upward only if you know which way is up. Digging the wrong direction buries you deeper into the frozen tomb',
        'Stay calm. Panic burns oxygen faster than a wildfire. You have 15 minutes before the snow hardens into concrete',
        'Punch toward the surface. If you see light, punch harder. If you hear voices, scream - but conserve your breath',
        'Create an air pocket by pushing snow away from your face. Every inch of space buys you another minute of life'
      ]
    },
    {
      title: 'Rescue & Recovery',
      tips: [
        'If you see someone buried, lock eyes on the last sighting. The human eye is a GPS - do not look away',
        'Shout to pinpoint location. Sound travels through snow. Coordinate with others - form a search line',
        'Probe every foot. Use ski poles, branches, anything long and sharp. Buried victims are often shallow',
        'Dig with hands and skis. Shovels are best, but bare hands can save a life in the first critical minutes',
        'Once found, clear airway first. Check for breathing. Begin CPR if needed. Hypothermia is the next enemy'
      ]
    }
  ]
},
volcano: {
  name: 'Volcanic Eruption',
  icon: '🌋',
  color: '#ff6e40',
  emergency: 'VOLCANIC ERUPTION: The earth tears open. Sky turns black with ash. Lava rivers flow like blood from a wound. Evacuate immediately - pyroclastic flows travel faster than a racing car.',
  sections: [
    {
      title: 'The Awakening - First Signs',
      tips: [
        'The ground trembles like a sleeping giant. Feel the vibration. If the mountain shakes, the mountain speaks',
        'Ash begins to fall like gray snow. Cover your mouth with a damp cloth. Ash is powdered glass to your lungs',
        'Listen for the roar. A volcano does not whisper. If you hear it, you are too close. Run perpendicular to the ash cloud',
        'Grab goggles and a mask. Eye protection is survival. Ash blinds. Protect your windows into the world',
        'Fill every container with water. Ashfall will poison rivers and wells. Water is life - hoard it like gold'
      ]
    },
    {
      title: 'Pyroclastic Surge - Running from Death',
      tips: [
        'Do not look back. Pyroclastic flows move at 700 kilometers per hour - faster than any human can sprint',
        'Seek high ground. Hot ash and gas flow downhill like liquid fire. Elevation is sanctuary',
        'If caught outside, cover your head and face. Curl into a ball. Let your back take the burning punishment',
        'Breathe through cloth. Ash will fill your lungs like cement. Wet the cloth - moisture traps the deadly particles',
        'Do not shelter in low areas. Ravines and valleys are death traps. They channel the fire like a furnace'
      ]
    },
    {
      title: 'Ashfall & Lava - The Long Wait',
      tips: [
        'Stay indoors. Close all windows and doors. Seal gaps with wet towels - ash finds every crack',
        'Do not drive. Ash clogs engines. A stalled car is a coffin on wheels. Wait for the sky to clear',
        'Listen to emergency broadcasts. The volcano dictates the timeline. Patience is your only weapon',
        'Wear long sleeves and pants. Ash burns exposed skin. Cover yourself like a desert wanderer',
        'Help the vulnerable. Elderly and children struggle with ash-filled air. Share masks and shelter'
      ]
    }
  ]
},
lightning: {
  name: 'Lightning Strike',
  icon: '⚡',
  color: '#ffd740',
  emergency: 'LIGHTNING WARNING: The sky turns electric. Hair stands on end. You are a target. Drop to your feet - do not lie flat. Make yourself small. The storm is a sniper. Do not give it a clear shot.',
  sections: [
    {
      title: 'The Electric Warning - Before the Strike',
      tips: [
        'Hair stands up. Skin tingles. The air tastes like metal. These are your last seconds - react now',
        'Assume the lightning crouch. Squat low on the balls of your feet. Heels together. Hands over ears. Head tucked',
        'Minimize contact with the ground. Lightning spreads through earth like ripples in a pond',
        'Do not lie flat. A prone body is a larger target. Crouching makes you smaller, harder to hit',
        'Discard metal objects. Umbrellas, golf clubs, backpacks with metal frames. They attract the sky\'s fury'
      ]
    },
    {
      title: 'In the Open - No Shelter',
      tips: [
        'Avoid tall trees. Lightning seeks the highest point. A lone tree is a lightning rod',
        'Stay away from water. Ponds, lakes, even puddles. Water conducts electricity better than copper wire',
        'Do not stand near metal fences or power lines. They carry current for miles',
        'Get inside a hard-topped vehicle. A car is a metal cage. Lightning will flow around you, not through you',
        'If in a group, spread out. Do not huddle. Lightning may strike once, but it can kill many'
      ]
    },
    {
      title: 'Aftermath - Lightning Strike Victim',
      tips: [
        'Check for pulse and breathing. Lightning stops hearts. Start CPR immediately',
        'Burn wounds are common. Treat with cool water and sterile bandages. Do not apply ice directly',
        'Neurological damage may occur. Confusion, memory loss, numbness. Seek medical help urgently',
        'Lightning can strike twice. Move victims to shelter before the next storm cell arrives',
        'Do not fear touching a victim. They do not carry an electrical charge. Your touch could save their life'
      ]
    }
  ]
},
desert: {
  name: 'Stranded in Desert',
  icon: '🏜️',
  color: '#ffab40',
  emergency: 'DESERT SURVIVAL: The sun is executioner. Heat is assassin. Water is your only currency. Do not ration sweat - ration water. Travel at night. Rest in shade. The desert kills the unprepared.',
  sections: [
    {
      title: 'The Sun - Your Greatest Enemy',
      tips: [
        'Cover every inch of skin. The sun burns like acid. Use a shirt as a head wrap - leave only eyes exposed',
        'Create shade immediately. A makeshift shelter doubles your survival time. Use a blanket, jacket, or even a cardboard box',
        'Do not lie directly on hot sand. It conducts heat into your body. Elevate yourself on clothing or debris',
        'Wear sunglasses or create eye slits. Sand reflects blinding light. Snow blindness happens in deserts too',
        'Stay still during peak hours (11am-4pm). Movement creates heat. Heat creates sweat. Sweat wastes water'
      ]
    },
    {
      title: 'Water - The Currency of Life',
      tips: [
        'Find dry riverbeds. Dig in the lowest point of bends. Moisture hides beneath the surface like buried treasure',
        'Follow animal tracks. Birds fly toward water at dawn and dusk. Their wings are your compass',
        'Cacti hold water. But know the species - barrel cactus is safe, others are poison. Cut, crush, drink',
        'Make a solar still. Dig a hole, place a container at bottom, cover with plastic. The sun will sweat for you',
        'Do not drink your own urine. It dehydrates you faster. Salt content forces your kidneys to use more water'
      ]
    },
    {
      title: 'Navigation - Finding Your Way',
      tips: [
        'Travel at night. The moon and stars guide you. Daytime movement is suicide under the burning eye',
        'Use shadows as a compass. In the northern hemisphere, shadows move clockwise. Point your watch to the sun',
        'Look for vegetation. Trees and shrubs grow near water. Green means life - follow it',
        'Climb high ground at dusk. Scan for signs of civilization - roads, structures, smoke, light',
        'Leave markers. Arrows in sand, stacked rocks, torn clothing. Rescuers follow your trail like detectives'
      ]
    }
  ]
},
jungle: {
  name: 'Lost in Jungle',
  icon: '🌴',
  color: '#3fb950',
  emergency: 'JUNGLE SURVIVAL: The green labyrinth closes around you. Sounds surround you. Invisible eyes watch. Do not panic. Find water first. Then find high ground. The jungle provides - but it also takes.',
  sections: [
    {
      title: 'Orientation - Escaping the Green Maze',
      tips: [
        'Find a river. Streams flow downhill. Follow them to civilization. Water is your highway out of the maze',
        'Look for the sun. Moss does not reliably point north. The sun rises in the east - use shadows to navigate',
        'Climb a tall tree. The canopy is your map. Look for clearings, roads, smoke, or water',
        'Listen for human sounds. Dogs barking, engines humming, roosters crowing. Civilization whispers through the jungle',
        'Mark your path. Break branches, pile rocks, carve arrows into bark. Do not walk in circles'
      ]
    },
    {
      title: 'Dangers - What Wants to Kill You',
      tips: [
        'Do not touch colorful frogs. Their skin carries poison that stops a human heart in minutes',
        'Watch for snakes on branches. Green tree pythons blend perfectly with leaves. Look before grabbing',
        'Avoid giant centipedes. Their bite feels like a hot knife. Pain can last for days',
      'Do not step on leafcutter ant trails. They do not bite, but they will swarm. Millions of tiny soldiers',
        'Check your boots every morning. Spiders and scorpions seek warmth. Shake before wearing'
      ]
    },
    {
      title: 'Food & Water - Jungle Pharmacy',
      tips: [
        'Find bamboo. Cut a section. Water stored inside is clean and safe. Nature\'s water bottle',
        'Look for palm trees. The heart of palm is edible raw. Peel the layers until you reach the soft core',
        'Eat termites. They are protein. Crush them into a paste if you cannot stomach the crunch',
        'Avoid white sap. Milky liquid from broken stems is often poison. If it stings your skin, do not eat it',
        'Test unknown plants. Rub on inner elbow. Wait 15 minutes. Then lip. Then tongue. Then swallow - slowly'
      ]
    }
  ]
},
urban: {
  name: 'Urban Disaster - City Collapse',
  icon: '🏙️',
  color: '#58a6ff',
  emergency: 'URBAN COLLAPSE: The city falls silent. No power. No water. No law. The jungle has concrete teeth. Trust no one. Stockpile resources. Stay hidden. The first 72 hours are the most dangerous.',
  sections: [
    {
      title: 'The First Hour - Immediate Action',
      tips: [
        'Fill every bathtub, sink, and container with water. The taps will run dry within hours. Water is now gold',
        'Stockpile cash. ATMs will fail. Credit cards become plastic trash. Small bills buy everything',
        'Find a radio. Batteries are life. Information is your only map through the chaos',
        'Secure your home. Board windows. Reinforce doors. The unprepared will come looking for what you have',
        'Fill your gas tank. Fuel is mobility. When stations close, your car becomes a fortress on wheels'
      ]
    },
    {
      title: 'Scavenging - The Urban Hunt',
      tips: [
        'Hit hardware stores first. Duct tape, rope, tarps, tools. These are worth more than gold in collapse',
        'Pharmacies are treasure rooms. Antibiotics, painkillers, bandages. Medicine becomes currency',
        'Grocery stores are war zones. Go at dawn or dusk. Avoid crowds. Grab canned goods, rice, dried beans',
        'Office buildings are overlooked. Vending machines hold food. Break rooms have first aid kits',
        'Roofs are sanctuary. High ground is defensible. Create a path upward, then block the stairs'
      ]
    },
    {
      title: 'Safety - Surviving Human Animals',
      tips: [
        'Do not advertise your supplies. Curtains drawn. Lights off. Silence is your shield',
        'Build a go-bag. Keep it by the door. When you need to flee, you will have seconds, not minutes',
        'Trust your gut. If a stranger feels wrong, they are wrong. Polite hesitation kills',
        'Form a small group. Three to five people. More than that attracts attention. Less than that is vulnerable',
        'Establish watch shifts. The city never sleeps. Neither should your guard'
      ]
    }
  ]
},
cave: {
  name: 'Trapped in Cave',
  icon: '🕳️',
  color: '#8b949e',
  emergency: 'CAVE TRAPPED: Darkness is complete. Walls breathe. Water drips like a countdown timer. Stay calm. Conserve light. Do not explore deeper. The earth is patient. It will wait for you to make a mistake.',
  sections: [
    {
      title: 'Darkness - Your New Reality',
      tips: [
        'Stop moving immediately. Every step could be a fall into an abyss. Sit. Breathe. Think',
        'Preserve your light source. A phone flashlight drains in hours. Your mind must become your eyes',
        'Feel your surroundings. Map the space with your hands. Create a mental image of every rock and passage',
        'Mark your entrance. Tie clothing, pile stones, scratch arrows. The way out is the only path that matters',
        'Stay warm. Cave temperatures drop dangerously. Huddle with others. Share body heat like currency'
      ]
    },
    {
      title: 'Resources - What the Cave Provides',
      tips: [
        'Find dripping water. Stalactites mean moisture. Catch drips in a container. Cave water is usually clean',
        'Listen for flowing water. Underground rivers lead to exits. Follow the sound, but move carefully',
        'Bats are guides. Their flight paths lead to entrances and exits. Watch where they disappear',
        'Look for air movement. A breeze means an opening. Feel for cold or warm drafts on your skin',
        'Conserve energy. Do not shout unless you hear rescuers. Your voice is a finite resource'
      ]
    },
    {
      title: 'Rescue - Being Found',
      tips: [
        'Make noise in patterns. Three taps, three shouts, three flashes. Rescue teams recognize the signal',
        'Create a light beacon. If you have one flashlight, point it toward the entrance. Do not shine randomly',
        'Build a small fire if safe. Smoke rises. But only if you have ventilation - carbon monoxide kills silently',
        'Stay near the entrance you entered. Do not wander deeper. Rescuers will search from the outside in',
        'Conserve hope. Rescue takes time. Every hour feels like a day. But the surface is waiting for your return'
      ]
    }
  ]
},
plane: {
  name: 'Plane Crash Survival',
  icon: '✈️',
  color: '#ff5252',
  emergency: 'AIRCRAFT EMERGENCY: Brace position. Head down. Arms wrapped. The ground rushes up. Survive the impact first. Then escape the wreckage. Fire is your second enemy. Get out. Get away. Get help.',
  sections: [
    {
      title: 'Impact - Surviving the Crash',
      tips: [
        'Brace position. Bend forward. Head against the seat in front. Hands over your head. Elbows protecting your face',
        'Remove sharp objects from pockets. Pens, glasses, jewelry become weapons against your own body',
        'Tie your shoes tightly. If you survive, you will walk through debris. Loose shoes are lost shoes',
        'Count rows to the nearest exit. Smoke fills cabins in seconds. You must crawl blind to the light',
        'Stay belted until the aircraft stops moving. Secondary impacts kill those who unbuckle too early'
      ]
    },
    {
      title: 'Evacuation - Seconds to Escape',
      tips: [
        'Do not retrieve luggage. Bags kill. They block aisles and slow others. Leave everything behind',
        'Cover your mouth with cloth. Smoke and fumes choke. Crawl low - air is clearer near the floor',
        'Jump from the wing with care. Wing surfaces are slippery. Slide, do not step. Fuel may be leaking',
        'Move upwind from the wreckage. Fire follows fuel vapor. Get at least 500 feet away',
        'Help others. But do not become a victim. Pull someone only if you can do so without endangering yourself'
      ]
    },
    {
      title: 'Aftermath - Wilderness Waiting',
      tips: [
        'Assess injuries. Stop bleeding first. Use torn clothing as bandages. Broken bones need splints',
        'Find the emergency locator transmitter. ELTs broadcast your position. Do not turn it off',
        'Stay near the wreckage. It is visible from air. Wandering into forest makes you invisible',
        'Signal rescuers. Use bright fabric on trees. Arrange debris into SOS shape. Three fires in a triangle',
        'Ration any food found. Aircraft emergency kits have supplies. Make them last - rescue may take days'
      ]
    }
  ]
},
tsunami2: {
  name: 'Coastal Tsunami',
  icon: '🌊',
  color: '#4fc3f7',
  emergency: 'TSUNAMI APPROACHING: The sea withdraws. Fish flop on exposed sand. This is not a miracle. This is a warning. The ocean is gathering its strength. Run. Do not look back. High ground is life.',
  sections: [
    {
      title: 'The Ocean\'s Warning - Seconds to Decide',
      tips: [
        'The sea retreats unnaturally. Reefs appear. Fish stranded. This is the tsunami\'s shadow. You have 5-15 minutes',
        'Do not go to the beach to watch. Curiosity kills. The wave is faster than any human sprint',
        'Listen for the roar. A tsunami sounds like a freight train or jet engine. If you hear it, you are too close',
        'Drop everything. A backpack slows you. Shoes slow you. Run barefoot if you must. Speed is survival',
        'Grab a child in each arm. Families move together. Do not waste seconds searching for loved ones'
      ]
    },
    {
      title: 'The Climb - Finding Sanctuary',
      tips: [
        'Climb the tallest building nearby. Reinforced concrete floors 3 and above are safe zones',
        'Climb a tree if no building exists. Every meter above ground increases your odds exponentially',
        'Do not use a car. Traffic jams trap you. The wave carries vehicles like toys. Run on foot',
        'Head inland AND upward. Far from shore is not enough. Elevation is the true protection',
        'If no high ground exists, climb onto something that floats. Debris, doors, even coolers can be life rafts'
      ]
    },
    {
      title: 'The Wave - When Water Attacks',
      tips: [
        'If caught, grab a floating object. Debris becomes a life raft. Hold on with all your strength',
        'Protect your head. Debris travels at deadly speeds. Tuck your chin, cover your skull',
        'Breathe before impact. The wave will tumble you. You may be underwater for 30 seconds or more',
        'Swim over the wave, not through it. Dive under if you cannot climb over. The trough is safer than the crest',
        'Find something to climb after the first wave passes. Subsequent waves may be larger. Stay high, stay alive'
      ]
    }
  ]
}
};




//should I add thhis in existing survival.js file?



// Categories list for sidebar
const categories = [
  { id: 'tsunami', name: 'Tsunami', icon: '🌊' },
  { id: 'cyclone', name: 'Cyclone / Hurricane', icon: '🌀' },
  { id: 'flood', name: 'Flood', icon: '🌊' },
  { id: 'earthquake', name: 'Earthquake', icon: '🌋' },
  { id: 'wildfire', name: 'Wildfire', icon: '🔥' },
  { id: 'heatwave', name: 'Extreme Heat', icon: '🥵' },
  { id: 'blizzard', name: 'Blizzard / Extreme Cold', icon: '❄️' },
  { id: 'ocean', name: 'Ocean Emergencies', icon: '🌊' },
  { id: 'medical', name: 'Medical Emergencies', icon: '🚑' },
  { id: 'stranded', name: 'Stranded on Island', icon: '🏝️' },
  { id: 'foodWater', name: 'Food & Water Survival', icon: '🍽️' },
  // NEW CATEGORIES - ADD THESE
  { id: 'avalanche', name: 'Avalanche', icon: '❄️' },
  { id: 'volcano', name: 'Volcanic Eruption', icon: '🌋' },
  { id: 'lightning', name: 'Lightning Strike', icon: '⚡' },
  { id: 'desert', name: 'Stranded in Desert', icon: '🏜️' },
  { id: 'jungle', name: 'Lost in Jungle', icon: '🌴' },
  { id: 'urban', name: 'Urban Collapse', icon: '🏙️' },
  { id: 'cave', name: 'Trapped in Cave', icon: '🕳️' },
  { id: 'plane', name: 'Plane Crash Survival', icon: '✈️' },
  { id: 'tsunami2', name: 'Coastal Tsunami', icon: '🌊' }
];

let currentCategory = 'tsunami';

// Render categories sidebar
function renderCategories() {
  const container = document.getElementById('category-list');
  if (!container) return;
  
  container.innerHTML = categories.map(cat => `
    <button class="category-item ${currentCategory === cat.id ? 'active' : ''}" data-category="${cat.id}">
      <span class="category-icon">${cat.icon}</span>
      <span>${cat.name}</span>
    </button>
  `).join('');
  
  // Add event listeners
  document.querySelectorAll('.category-item').forEach(btn => {
    btn.addEventListener('click', () => {
      currentCategory = btn.dataset.category;
      renderCategories();
      renderContent(currentCategory);
      renderSearchResults(''); // Clear search
    });
  });
}

// Render content for selected category
function renderContent(categoryId) {
  const data = survivalData[categoryId];
  const container = document.getElementById('survival-content');
  if (!container || !data) return;
  
  container.setAttribute('data-disaster', categoryId);
  
  container.innerHTML = `
    <div class="category-title">
      <span class="category-title-icon">${data.icon}</span>
      <div>
        <h2>${data.name} Survival Guide</h2>
        <p>Essential tips to survive and stay safe during ${data.name.toLowerCase()} events</p>
      </div>
    </div>
    
    <div class="emergency-alert">
      <strong>🚨 IMMEDIATE ACTION</strong>
      <p>${data.emergency}</p>
    </div>
    
    ${data.sections.map(section => `
      <div class="tips-section">
        <h3>${section.title}</h3>
        <div class="tips-grid">
          ${section.tips.map((tip, idx) => `
            <div class="tip-card">
              <div class="tip-number">TIP ${idx + 1}</div>
              <p>${tip}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('')}
  `;

  // 👇 ADD THE TSUNAMI-SPECIFIC EFFECTS HERE (AFTER innerHTML) 👇
  
  // Add tsunami-specific visual effects
  if (categoryId === 'tsunami') {
    const icon = document.querySelector('.category-title-icon');
    if (icon) {
      icon.style.animation = 'tsunamiIcon 4s ease-in-out infinite';
    }
  }
}

// Search functionality
function renderSearchResults(searchTerm) {
  if (!searchTerm || searchTerm.trim() === '') {
    renderContent(currentCategory);
    return;
  }
  
  const term = searchTerm.toLowerCase();
  const results = [];
  
  // Search through all survival data
  for (const [categoryId, data] of Object.entries(survivalData)) {
    const categoryResults = { categoryId, categoryName: data.name, icon: data.icon, tips: [] };
    
    data.sections.forEach(section => {
      section.tips.forEach(tip => {
        if (tip.toLowerCase().includes(term) || section.title.toLowerCase().includes(term)) {
          categoryResults.tips.push({ section: section.title, tip });
        }
      });
    });
    
    if (categoryResults.tips.length > 0) {
      results.push(categoryResults);
    }
  }
  
  const container = document.getElementById('survival-content');
  if (!container) return;
  
  if (results.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon">🔍</div>
        <p>No survival tips found for "${searchTerm}"</p>
        <p style="font-size: 0.8rem; margin-top: 0.5rem;">Try searching for: tsunami, flood, earthquake, cpr, bleeding, dehydration</p>
      </div>
    `;
    return;
  }
  
  container.innerHTML = `
    <div class="category-title">
      <span class="category-title-icon">🔍</span>
      <div>
        <h2>Search Results: "${searchTerm}"</h2>
        <p>Found ${results.reduce((acc, r) => acc + r.tips.length, 0)} survival tips</p>
      </div>
    </div>
    
    ${results.map(result => `
      <div class="tips-section">
        <h3>${result.icon} ${result.categoryName}</h3>
        <div class="tips-grid">
          ${result.tips.map(tip => `
            <div class="tip-card">
              <div class="tip-number">📌</div>
              <p><strong>${tip.section}:</strong> ${tip.tip}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('')}
  `;
}

// Initialize Survival Page
function initSurvival() {
  renderCategories();
  renderContent(currentCategory);
  
  // Search input listener
  const searchInput = document.getElementById('survival-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderSearchResults(e.target.value);
    });
  }
}

// Export for global access
window.initSurvival = initSurvival;

