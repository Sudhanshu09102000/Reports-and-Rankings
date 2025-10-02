const questions = {
  // World Competitiveness Index
  1: {
    text: `Which country secured the 1st rank in the World Competitiveness Index 2025?`,
    options: [`Denmark`, `Switzerland`, `Singapore`, `USA`],
    correct: `2`,
    image: ``
  },
  2: {
    text: `What is India's rank in the World Competitiveness Index 2025?`,
    options: [`40th`, `41st`, `39th`, `4th`],
    correct: `2`,
    image: ``
  },
  3: {
    text: `Which organization publishes the World Competitiveness Index?`,
    options: [`IMD`, `IEP`, `Transparency International`, `SIPRI`],
    correct: `1`,
    image: ``
  },
  // World Happiness Report
  4: {
    text: `Which country ranks 1st in the World Happiness Report 2025?`,
    options: [`Finland`, `Norway`, `Iceland`, `Singapore`],
    correct: `1`,
    image: ``
  },
  5: {
    text: `What is India's rank in the World Happiness Report 2025?`,
    options: [`115th`, `118th`, `40th`, `130th`],
    correct: `2`,
    image: ``
  },
  6: {
    text: `Who publishes the World Happiness Report?`,
    options: [`Oxford Wellbeing Research Centre & Gallup & UN Sustainable Development Solutions Network (UNSDSN)`, `IMD`, `Global Firepower`, `IEP`],
    correct: `1`,
    image: ``
  },
  // Corruption Perceptions Index
  7: {
    text: `Which country topped the Corruption Perceptions Index (CPI) 2025?`,
    options: [`India`, `Denmark`, `Switzerland`, `Finland`],
    correct: `2`,
    image: ``
  },
  8: {
    text: `What is India's rank in the Corruption Perceptions Index (CPI) 2025?`,
    options: [`96th`, `40th`, `159th`, `130th`],
    correct: `1`,
    image: ``
  },
  9: {
    text: `Which organization releases the Corruption Perceptions Index?`,
    options: [`Transparency International`, `IMD`, `UNDP`, `Henley & Partners`],
    correct: `1`,
    image: ``
  },
  // Climate Change Performance Index
  10: {
    text: `Who ranks first in Climate Change Performance Index (CCPI) 2025?`,
    options: [`No country ranked 1st`, `Finland`, `Germany`, `USA`],
    correct: `1`,
    image: ``
  },
  11: {
    text: `What is India’s rank in the Climate Change Performance Index (CCPI) 2025?`,
    options: [`4th`, `40th`, `10th`, `14th`],
    correct: `3`,
    image: ``
  },
  12: {
    text: `Who publishes the Climate Change Performance Index (CCPI)?`,
    options: [`Germanwatch, New Climate Institute, Climate Action Network International`, `IMD`, `Transparency International`, `UNDP`],
    correct: `1`,
    image: ``
  },
  // Global Peace Index
  13: {
    text: `Which country holds the top spot in the Global Peace Index (GPI) 2025?`,
    options: [`Iceland`, `Norway`, `Finland`, `Switzerland`],
    correct: `1`,
    image: ``
  },
  14: {
    text: `What is India's rank on the Global Peace Index (GPI) 2025?`,
    options: [`40th`, `115th`, `10th`, `4th`],
    correct: `2`,
    image: ``
  },
  15: {
    text: `Who publishes the Global Peace Index (GPI)?`,
    options: [`IEP`, `IMD`, `Gallup`, `SIPRI`],
    correct: `1`,
    image: ``
  },
  // World Press Freedom Index
  16: {
    text: `Which country ranks first in World Press Freedom Index 2025?`,
    options: [`Norway`, `Iceland`, `Finland`, `Singapore`],
    correct: `1`,
    image: ``
  },
  17: {
    text: `What is India's rank in the World Press Freedom Index 2025?`,
    options: [`151st`, `130th`, `96th`, `40th`],
    correct: `1`,
    image: ``
  },
  18: {
    text: `Who publishes the World Press Freedom Index?`,
    options: [`Reporters Without Borders (RSF)`, `IMD`, `UNDP`, `IEP`],
    correct: `1`,
    image: ``
  },
  // Human Development Report
  19: {
    text: `Which country ranks first in the Human Development Report 2025?`,
    options: [`Iceland`, `Switzerland`, `Norway`, `Singapore`],
    correct: `1`,
    image: ``
  },
  20: {
    text: `What is India's rank in the Human Development Report 2025?`,
    options: [`130th`, `115th`, `40th`, `159th`],
    correct: `1`,
    image: ``
  },
  21: {
    text: `Who publishes the Human Development Report?`,
    options: [`UNDP`, `IMD`, `IEP`, `Henley & Partners`],
    correct: `1`,
    image: ``
  },
  // Global Firepower Index
  22: {
    text: `Which country ranks first in the Global Firepower Index 2025?`,
    options: [`Switzerland`, `USA`, `India`, `Russia`],
    correct: `2`,
    image: ``
  },
  23: {
    text: `What is India's rank in the Global Firepower Index 2025?`,
    options: [`2nd`, `4th`, `10th`, `14th`],
    correct: `2`,
    image: ``
  },
  24: {
    text: `Who publishes the Global Firepower Index?`,
    options: [`Global Firepower`, `Gallup & UNSDSN`, `UNDP`, `IMD`],
    correct: `1`,
    image: ``
  },
  // SIPRI Global Arms Transfer
  25: {
    text: `What is India's rank in the SIPRI Global Arms Transfer Report 2025?`,
    options: [`1st`, `2nd`, `4th`, `14th`],
    correct: `2`,
    image: ``
  },
  26: {
    text: `Who publishes the SIPRI Global Arms Transfer Report?`,
    options: [`SIPRI`, `IMD`, `Global Firepower`, `UNDP`],
    correct: `1`,
    image: ``
  },
  // Henley Passport Index
  27: {
    text: `Which country ranks first in the Henley Passport Index 2025?`,
    options: [`Singapore`, `Norway`, `Switzerland`, `Denmark`],
    correct: `1`,
    image: ``
  },
  28: {
    text: `What is India's rank in the Henley Passport Index 2025?`,
    options: [`40th`, `85th`, `130th`, `159th`],
    correct: `2`,
    image: ``
  },
  29: {
    text: `Who publishes the Henley Passport Index?`,
    options: [`Henley & Partners`, `IEP`, `IMD`, `Global Firepower`],
    correct: `1`,
    image: ``
  },
  // Global Terrorism Index
  30: {
    text: `Which country ranks first in the Global Terrorism Index (GTI) 2025?`,
    options: [`Burkina Faso`, `India`, `USA`, `Singapore`],
    correct: `1`,
    image: ``
  },
  31: {
    text: `What is India's rank in the Global Terrorism Index (GTI) 2025?`,
    options: [`2nd`, `14th`, `4th`, `10th`],
    correct: `2`,
    image: ``
  },
  32: {
    text: `Who publishes the Global Terrorism Index (GTI)?`,
    options: [`IEP`, `IMD`, `SIPRI`, `Gallup & UNSDSN`],
    correct: `1`,
    image: ``
  },
  33: {
    text: `Which country ranks 1st in the Global Innovation Index (GII) 2024?`,
    options: [`USA`, `Singapore`, `Switzerland`, `Luxembourg`],
    correct: `3`,
    image: ``
  },
  34: {
    text: `What is India's rank in the Global Innovation Index (GII) 2024?`,
    options: [`39th`, `49th`, `84th`, `105th`],
    correct: `1`,
    image: ``
  },
  35: {
    text: `Which organization publishes the Global Innovation Index (GII)?`,
    options: [`World Bank`, `World Intellectual Property Organization (WIPO)`, `Fraser Institute`, `World Economic Forum`],
    correct: `2`,
    image: ``
  },
  // Network Readiness Index 2024
  36: {
    text: `Which country ranks 1st in the Network Readiness Index 2024?`,
    options: [`Singapore`, `US`, `Switzerland`, `Luxembourg`],
    correct: `2`,
    image: ``
  },
  37: {
    text: `What is India's rank in the Network Readiness Index 2024?`,
    options: [`49th`, `63rd`, `84th`, `105th`],
    correct: `1`,
    image: ``
  },
  38: {
    text: `Which organization publishes the Network Readiness Index?`,
    options: [`Portulans Institute`, `WIPO`, `IMF`, `World Bank`],
    correct: `1`,
    image: ``
  },
  // Global Nature Conservation Index 2024
  39: {
    text: `Which country is ranked 1st in the Global Nature Conservation Index 2024?`,
    options: [`Luxembourg`, `Iceland`, `Belarus`, `Switzerland`],
    correct: `1`,
    image: ``
  },
  40: {
    text: `What is India’s rank in the Global Nature Conservation Index 2024?`,
    options: [`129th`, `176th`, `39th`, `49th`],
    correct: `2`,
    image: ``
  },
  41: {
    text: `Who publishes the Global Nature Conservation Index 2024?`,
    options: [`IMF`, `Goldman Sonnenfeldt School of Sustainability and Climate Change`, `Portulans Institute`, `World Bank`],
    correct: `2`,
    image: ``
  },
  // Global Hunger Index 2024
  42: {
    text: `Which country topped the Global Hunger Index 2024?`,
    options: [`Belarus`, `Iceland`, `Luxembourg`, `Singapore`],
    correct: `1`,
    image: ``
  },
  43: {
    text: `What is India’s rank in the Global Hunger Index 2024?`,
    options: [`105th`, `84th`, `39th`, `129th`],
    correct: `1`,
    image: ``
  },
  44: {
    text: `Who publishes the Global Hunger Index 2024?`,
    options: [`Concern Worldwide & Welthungerhilfe`, `IMF`, `WIPO`, `World Bank`],
    correct: `1`,
    image: ``
  },
  // Index of Economic Freedom 2024
  45: {
    text: `Which country ranks 1st in the Index of Economic Freedom 2024?`,
    options: [`Hong Kong`, `Singapore`, `USA`, `Iceland`],
    correct: `1`,
    image: ``
  },
  46: {
    text: `What is India's rank in the Index of Economic Freedom 2024?`,
    options: [`84th`, `49th`, `63rd`, `39th`],
    correct: `1`,
    image: ``
  },
  47: {
    text: `Who publishes the Index of Economic Freedom?`,
    options: [`Fraser Institute`, `World Economic Forum`, `World Bank`, `IMF`],
    correct: `1`,
    image: ``
  },
  // AI Readiness Index 2024
  48: {
    text: `Which country ranks 1st in AI Readiness Index 2024?`,
    options: [`Singapore`, `Sweden`, `US`, `Luxembourg`],
    correct: `1`,
    image: ``
  },
  49: {
    text: `What is India’s rank in AI Readiness Index 2024?`,
    options: [`72nd`, `84th`, `105th`, `129th`],
    correct: `1`,
    image: ``
  },
  50: {
    text: `Who publishes the AI Readiness Index?`,
    options: [`International Monetary Fund (IMF)`, `World Bank`, `Portulans Institute`, `World Economic Forum`],
    correct: `1`,
    image: ``
  },
  // Global Energy Transition Index 2024
  51: {
    text: `Which country is ranked 1st in the Global Energy Transition Index 2024?`,
    options: [`Singapore`, `Sweden`, `Switzerland`, `Iceland`],
    correct: `2`,
    image: ``
  },
  52: {
    text: `What is India’s rank in the Global Energy Transition Index 2024?`,
    options: [`63rd`, `49th`, `129th`, `72nd`],
    correct: `1`,
    image: ``
  },
  53: {
    text: `Who publishes the Global Energy Transition Index?`,
    options: [`World Economic Forum`, `IMF`, `WIPO`, `World Bank`],
    correct: `1`,
    image: ``
  },
  // Global Gender Gap Index 2024
  54: {
    text: `Which country tops the Global Gender Gap Index 2024?`,
    options: [`Iceland`, `Sweden`, `Singapore`, `Luxembourg`],
    correct: `1`,
    image: ``
  },
  55: {
    text: `What is India’s rank in the Global Gender Gap Index 2024?`,
    options: [`129th`, `105th`, `176th`, `39th`],
    correct: `1`,
    image: ``
  },
  56: {
    text: `Who publishes the Global Gender Gap Index?`,
    options: [`World Economic Forum`, `World Bank`, `IMF`, `WIPO`],
    correct: `1`,
    image: ``
  },
  // World Bank's Logistics Performance Index (LPI) 2023
  57: {
    text: `Which country tops the World Bank's Logistics Performance Index (LPI) 2023?`,
    options: [`Sweden`, `Singapore`, `Hong Kong`, `USA`],
    correct: `2`,
    image: ``
  },
  58: {
    text: `What is India’s rank in the World Bank's Logistics Performance Index (LPI) 2023?`,
    options: [`38th`, `49th`, `139th`, `129th`],
    correct: `1`,
    image: ``
  },
  59: {
    text: `Who publishes the World Bank's Logistics Performance Index (LPI)?`,
    options: [`World Bank`, `World Economic Forum`, `WIPO`, `Fraser Institute`],
    correct: `1`,
    image: ``
  }
};

const explanations = {
  1: { text: `Switzerland secured the top spot in the World Competitiveness Index 2025 due to its robust economic performance, innovation, and infrastructure, maintaining a leading position for global competitiveness assessment.` , image: `` },
  2: { text: `India ranks 41st in the World Competitiveness Index 2025, reflecting areas of incremental improvement but highlighting needs in infrastructure, education, and government efficiency compared to peer nations.` , image: `` },
  3: { text: `The World Competitiveness Index is published by the Institute for Management Development (IMD), a Swiss-based organization that analyses countries on economic performance, government efficiency, and innovation.` , image: `` },
  4: { text: `Finland has ranked first worldwide in the World Happiness Report 2025, consistently appreciated for high levels of social trust, welfare, and quality of life.` , image: `` },
  5: { text: `India placed 118th in the World Happiness Report 2025, which measures life satisfaction and well-being through global surveys conducted by Gallup and affiliated organizations.` , image: `` },
  6: { text: `The World Happiness Report is issued jointly by the Oxford Wellbeing Research Centre, Gallup, and the UN Sustainable Development Solutions Network, known for ranking nations on happiness and social well-being.` , image: `` },
  7: { text: `Denmark topped the Corruption Perceptions Index (CPI) 2025, recognized for transparent governance and low corruption levels in public administration.` , image: `` },
  8: { text: `India stands at 96th rank in the Corruption Perceptions Index 2025, indicating key challenges in governance and transparency compared to the top-performing countries.` , image: `` },
  9: { text: `Transparency International publishes the Corruption Perceptions Index, using reports and expert surveys to measure perceived levels of public sector corruption worldwide.` , image: `` },
  10: { text: `No country was awarded the first rank in the Climate Change Performance Index (CCPI) 2025; the top performers did not fully meet all targets required for the highest ranking in climate action.` , image: `` },
  11: { text: `India is ranked 10th in the Climate Change Performance Index (CCPI) for 2025, highlighting its progress in emissions reduction, energy use, and climate policy within the global context.` , image: `` },
  12: { text: `The CCPI is issued by Germanwatch, New Climate Institute, and Climate Action Network International, evaluating countries on their climate protection efforts and policies.` , image: `` },
  13: { text: `Iceland secured first place in the Global Peace Index 2025, celebrated for its long-term political stability, minimal crime, and peaceful society.` , image: `` },
  14: { text: `India is ranked 115th in the Global Peace Index 2025, reflecting moderate improvement but continuing challenges in internal security and regional peace.` , image: `` },
  15: { text: `The Global Peace Index (GPI) is published by the Institute for Economics and Peace (IEP), which analyzes countries based on domestic and international conflicts, safety, and security.` , image: `` },
  16: { text: `Norway ranked first in the World Press Freedom Index 2025, recognized for guaranteeing press freedom and protecting journalists.` , image: `` },
  17: { text: `India placed 151st in the World Press Freedom Index 2025, demonstrating the need for improvement in media independence and safety of journalists.` , image: `` },
  18: { text: `Reporters Without Borders (RSF) issues the World Press Freedom Index each year, monitoring press freedom and journalist safety globally.` , image: `` },
  19: { text: `Iceland leads the Human Development Report 2025 rankings due to strong performance in health, education, and standard of living indicators.` , image: `` },
  20: { text: `India is ranked 130th in the Human Development Report 2025, indicating substantial progress in human development but still requiring advancement relative to higher-ranked nations.` , image: `` },
  21: { text: `The Human Development Report is published by the United Nations Development Programme (UNDP), measuring human development through health, education, and income indices.` , image: `` },
  22: { text: `The United States is ranked first in the Global Firepower Index 2025, reflecting its military strength, resources, and technological superiority.` , image: `` },
  23: { text: `India ranks 4th in the Global Firepower Index 2025, confirming its position among the world's most powerful militaries in terms of personnel, resources, and strategic capabilities.` , image: `` },
  24: { text: `Global Firepower publishes the Global Firepower Index, which evaluates the military strength of nations based on equipment, resources, and strategic presence.` , image: `` },
  25: { text: `India ranks 2nd in the SIPRI Global Arms Transfer Report 2025, marking it as one of the largest arms importers in the world.` , image: `` },
  26: { text: `The SIPRI Global Arms Transfer Report is published by the Stockholm International Peace Research Institute (SIPRI), which analyzes international arms transfers and trends.` , image: `` },
  27: { text: `Singapore holds the top rank in the Henley Passport Index 2025, granting its citizens the highest global travel freedom.` , image: `` },
  28: { text: `India stands at 85th rank in the Henley Passport Index 2025, indicating moderate travel freedom for Indian passport holders compared to top-ranking countries.` , image: `` },
  29: { text: `The Henley Passport Index is published by Henley & Partners, ranking global passports based on visa-free and visa-on-arrival access to destinations.` , image: `` },
  30: { text: `Burkina Faso ranks first in the Global Terrorism Index (GTI) 2025, highlighting high terrorism impact and risks in the region.` , image: `` },
  31: { text: `India is ranked 14th in the Global Terrorism Index 2025, reflecting its ongoing challenges in countering terrorism and ensuring security.` , image: `` },
  32: { text: `The Global Terrorism Index (GTI) is published by the Institute for Economics & Peace (IEP), assessing the effects and trends of terrorism worldwide each year.` , image: `` },
  33: { text: `Switzerland ranks first in the Global Innovation Index (GII) 2024 for its strong policies supporting innovation and advanced research, consistently leading global creativity and technology benchmarks.` , image: `` },
  34: { text: `India secured the 39th position in the Global Innovation Index (GII) 2024, indicating progress in research infrastructure and innovation, but facing competition from advanced economies.` , image: `` },
  35: { text: `The Global Innovation Index (GII) is published by the World Intellectual Property Organization (WIPO), providing a comparative analysis of global innovation capabilities and performance.` , image: `` },
  36: { text: `The United States ranks first in the Network Readiness Index 2024, reflecting its leadership in digital infrastructure, readiness, and innovation in network technologies.` , image: `` },
  37: { text: `India is ranked 49th in the Network Readiness Index 2024, which reflects its growing digital readiness and IT infrastructure while emphasizing the need for enhanced connectivity and skills.` , image: `` },
  38: { text: `The Network Readiness Index is published by Portulans Institute, measuring countries on digital infrastructure, access, usage, and impact on society.` , image: `` },
  39: { text: `Luxembourg tops the Global Nature Conservation Index 2024, recognized for its conservation policies and preservation of natural habitats, leading environmental sustainability efforts.` , image: `` },
  40: { text: `India is ranked 176th in the Global Nature Conservation Index 2024, showing ongoing challenges in environmental conservation and wildlife preservation.` , image: `` },
  41: { text: `It is developed by the Goldman Sonnenfeldt School of Sustainability and Climate Change at Ben-Gurion University and BioDB.com, a biodiversity database.` , image: `` },
  42: { text: `Belarus holds the top spot in the Global Hunger Index 2024, reflecting superior progress in reducing hunger and ensuring food security for its population.` , image: `` },
  43: { text: `India is placed 105th in the Global Hunger Index 2024, indicating urgency for improved nutrition, food access, and health programs to tackle malnutrition.` , image: `` },
  44: { text: `The Global Hunger Index is issued jointly by Concern Worldwide and Welthungerhilfe (German institute), assessing hunger levels and undernourishment worldwide.` , image: `` },
  45: { text: `Hong Kong ranks first in the Index of Economic Freedom 2024, recognized for low barriers to trade, labor freedom, and open markets supporting economic growth.` , image: `` },
  46: { text: `India is ranked 84th in the Index of Economic Freedom 2024, highlighting continuing liberalization and economic reforms, but with scope for further improvement.` , image: `` },
  47: { text: `The Index of Economic Freedom is published by the Fraser Institute, analyzing nations on economic freedom dimensions like openness, government size, and regulatory environment.` , image: `` },
  48: { text: `Singapore is ranked number one in the AI Readiness Index 2024, leading globally in the implementation and infrastructure supporting artificial intelligence innovation.` , image: `` },
  49: { text: `India ranks 72nd in the AI Readiness Index 2024, demonstrating a scaling AI ecosystem yet needing further development for global competitiveness.` , image: `` },
  50: { text: `The AI Readiness Index is published by the International Monetary Fund (IMF), measuring countries' capability to adopt and integrate artificial intelligence in their economy and society.` , image: `` },
  51: { text: `Sweden leads the Global Energy Transition Index 2024, recognized for progressive policies supporting renewable energy and sustainability goals.` , image: `` },
  52: { text: `India is ranked 63rd in the Global Energy Transition Index 2024, illustrating efforts in energy transition and adoption of clean energy solutions.` , image: `` },
  53: { text: `The Global Energy Transition Index is published by the World Economic Forum, ranking nations on their progress toward sustainable and secure energy systems.` , image: `` },
  54: { text: `Iceland tops the Global Gender Gap Index 2024, widely recognized for excellence in gender equality, bridging gaps in opportunity, education, and political representation.` , image: `` },
  55: { text: `India is ranked 129th in the Global Gender Gap Index 2024, showing continued work is needed to address gender disparities in economic participation and empowerment.` , image: `` },
  56: { text: `The Global Gender Gap Index is published by the World Economic Forum, monitoring national progress and trends in narrowing gender gaps across key sectors.` , image: `` },
  57: { text: `Singapore is first in the World Bank's Logistics Performance Index (LPI) 2023, marked by superior supply chain efficiency and world-class logistics infrastructure.` , image: `` },
  58: { text: `India achieved the 38th position in the World Bank's Logistics Performance Index (LPI) 2023, highlighting improvement in trade logistics but opportunities for further advancement in efficiency.` , image: `` },
  59: { text: `The Logistics Performance Index (LPI) is published by the World Bank, evaluating countries based on logistics competence, customs, infrastructure, shipping, and delivery timelines.` , image: `` }
};