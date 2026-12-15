// All text and data for the presentation lives here, so content can be edited without touching components.

export const SECTIONS = [
  ['overview', 'Overview'], ['problem', 'Problem'], ['solution', 'Solution'], ['product', 'Product'], ['data', 'Data'],
  ['soil-why', 'Soil'], ['soil', 'Soil types', 'soil-why'], ['soil-ai', 'Soil AI', 'soil-why'],
  ['soil-compare', 'Soil properties', 'soil-why'], ['soil-field', 'Soil in the field', 'soil-why'],
  ['stack', 'Tech stack'], ['risks', 'Risks'], ['future', 'Future'],
  ['architecture', 'Architecture & Team'], ['close', 'Q&A'],
];

export const NOTES = {
  overview: 'Open with the one-line pitch: AgriVision AI is a web platform where a farmer uploads one photo and instantly learns the crop disease, how to treat it, the soil type and the right crops to grow.',
  problem: 'Quote the two FAO figures. Then name the three pain points: late diagnosis, wrong pesticide spend, and crops planted on unsuitable soil. End with the opportunity: almost every farmer now carries a smartphone camera.',
  solution: 'Three steps: capture, analyse, act. Keep it simple. The user never sees the AI, they only see a clear answer and next steps.',
  product: 'Click the Soil analysis tab live. Point out the confidence bars and that every result comes with treatment and prevention. The leaf shown is a real image from the PlantVillage dataset.',
  data: 'Our models learn from 54,305 real, expert-labelled leaf images. These nine are real samples from the dataset. More data plus transfer learning is what gives us high accuracy without a supercomputer.',
  'soil-why': 'Switch from plants to soil. Quote the two FAO figures: almost all our food starts in soil, and a third of the world\'s soil is already degraded. Then the gap: a lab test takes days or weeks, so most farmers pick a crop by habit or guesswork.',
  soil: 'Click two or three soil types. The model identifies the soil, then our knowledge base recommends crops and care tips. That turns a prediction into a business decision for the farmer.',
  'soil-ai': 'Walk the five boxes left to right. Stress the quality check first: a bad photo is rejected before it reaches the model. Then show the sample response: soil type, confidence, top 3, and the crop list that comes from our knowledge base, not from the model.',
  'soil-compare': 'Click through the four properties. Black and clay hold water but drain badly, sandy drains fast but holds nothing. This is exactly the knowledge our rules use to turn a soil label into crop and care advice.',
  'soil-field': 'Be honest about scope: we do not replace a lab test. We give a fast first answer in the field and suggest a lab test for exact nutrient values. Finish with the four photo tips that the app shows the farmer.',
  stack: 'This is how we build it. React front end, Python FastAPI back end, TensorFlow for the models, SQLite and JSON for data, Docker, GitHub and cloud hosting for deployment. All industry-standard and free.',
  architecture: 'Walk the request left to right: the React app sends the photo to our REST API, the image pipeline cleans it, the model predicts, the knowledge base adds advice, and JSON comes back in under two seconds. Then drop to the bottom row: each of the four of us owns one layer of this diagram, front end, back end, machine learning, and data plus QA, and we all review each other\'s code on GitHub.',
  risks: 'Show we have thought about risk. Every limitation has a concrete mitigation. That is what a real product team does.',
  future: 'Where this goes next: an offline mobile app, regional languages with voice, and weather-based disease alerts.',
  close: 'Summarise in one sentence, thank the panel and invite questions.',
};

export const HERO_KPIS = [
  ['38', 'crop disease classes'], ['6', 'soil types'], ['54K+', 'training images'], ['< 2 s', 'time to result'],
];

export const PAIN_POINTS = [
  ['Late diagnosis.', 'Experts are far away and many diseases look alike.'],
  ['Wasted spend.', 'The wrong pesticide costs money and still loses the crop.'],
  ['Wrong crop, wrong soil.', 'Lab soil tests are slow, so most farmers guess.'],
];

export const STEPS = [
  ['4915', 'Capture', 'Upload a leaf or soil photo from a phone or laptop browser.'],
  ['43697', 'Analyse', 'Our trained AI models identify the disease or soil type with a confidence score.'],
  ['47274', 'Act', 'Get treatment, prevention steps and the best crops for that soil, instantly.'],
];

export const PRODUCT_FEATURES = [
  'Top-3 predictions with confidence scores',
  'Treatment and prevention for every disease',
  'Soil type with recommended crops',
  'Warns the user when confidence is low',
  'Scan history saved for each farmer',
];

// Example results shown in the interactive product preview
export const DEMO = {
  leaf: {
    img: 'leaf-potato-early-blight.jpg', alt: 'Potato leaf with early blight spots', pill: 'Disease detected', ok: false,
    title: 'Potato · Early blight', sub: 'Fungal infection (Alternaria solani)',
    conf: [['Early blight', 96.4], ['Late blight', 2.3], ['Healthy', 0.9]],
    a: ['Treatment', ['Remove and destroy infected lower leaves', 'Apply a copper or mancozeb fungicide as per label', 'Repeat every 7 to 10 days in humid weather']],
    b: ['Prevention', ['Rotate crops for 2 years', 'Water at the base, never on leaves', 'Use certified disease-free seed']],
  },
  soil: {
    img: 'soil-close.jpg', alt: 'Close-up of dark soil', pill: 'Soil identified', ok: true,
    title: 'Black soil (Regur)', sub: 'High moisture retention, rich in lime and iron',
    conf: [['Black', 91.2], ['Clay', 5.6], ['Alluvial', 1.9]],
    a: ['Recommended crops', ['Cotton, soybean, jowar', 'Sunflower, chickpea, wheat']],
    b: ['Care tips', ['Avoid over-irrigation; it turns sticky', 'Deep-plough after the dry season']],
  },
};

export const LEAVES = [
  ['tomato-target-spot', 'Tomato', 'Target spot'], ['potato-early-blight', 'Potato', 'Early blight'], ['apple-cedar-rust', 'Apple', 'Cedar apple rust'],
  ['tomato-bacterial-spot', 'Tomato', 'Bacterial spot'], ['apple-healthy', 'Apple', 'Healthy'], ['tomato-spider-mites', 'Tomato', 'Spider mites'],
  ['orange-citrus-greening', 'Orange', 'Citrus greening'], ['pepper-healthy', 'Bell pepper', 'Healthy'], ['tomato-late-blight', 'Tomato', 'Late blight'],
];

export const SOILS = [
  ['Alluvial', '#b08d57', 'Fertile river soil, rich in potash, drains well.', ['Rice', 'Wheat', 'Sugarcane', 'Jute', 'Pulses']],
  ['Black', '#2f2b2a', 'Holds moisture, rich in lime and iron; cracks when dry.', ['Cotton', 'Soybean', 'Jowar', 'Sunflower', 'Chickpea']],
  ['Red', '#a0412d', 'Iron-rich and porous, low in nitrogen.', ['Groundnut', 'Millets', 'Ragi', 'Pulses', 'Potato']],
  ['Laterite', '#b5651d', 'Acidic and leached; suits plantation crops.', ['Tea', 'Coffee', 'Cashew', 'Rubber', 'Coconut']],
  ['Clay', '#7d6a5a', 'Heavy and sticky, holds lots of water.', ['Paddy', 'Cabbage', 'Broccoli', 'Beans', 'Wheat']],
  ['Sandy', '#d9c08f', 'Light and fast-draining, low in nutrients.', ['Watermelon', 'Carrot', 'Groundnut', 'Bajra', 'Cucumber']],
];

export const STACK = [
  ['Frontend', 'What the user sees', [['HTML5', '#e34f26'], ['CSS3', '#1572b6'], ['JavaScript ES6+', '#e0b400'], ['React 18', '#149eca'], ['Vite', '#646cff'], ['Tailwind CSS', '#06b6d4'], ['Axios', '#5a29e4']]],
  ['Backend and API', 'Business logic', [['Python 3.11', '#3776ab'], ['FastAPI', '#009688'], ['REST + JSON', '#5b6472'], ['Uvicorn', '#2f4858'], ['Pydantic', '#e92063']]],
  ['AI and ML', 'The intelligence', [['TensorFlow', '#ff6f00'], ['Keras', '#d00000'], ['MobileNetV2', '#1f7a5c'], ['OpenCV', '#5c3ee8'], ['NumPy', '#4dabcf'], ['scikit-learn', '#f7931e']]],
  ['Data', 'Storage and knowledge', [['PlantVillage dataset', '#1f7a5c'], ['Soil image dataset', '#8b5e3c'], ['SQLite', '#003b57'], ['JSON knowledge base', '#5b6472']]],
  ['DevOps and cloud', 'Build, ship, run', [['Git and GitHub', '#24292f'], ['Docker', '#2496ed'], ['Google Colab GPU', '#f9ab00'], ['Vercel', '#111111'], ['Render', '#46e3b7']]],
];

export const FLOW = [
  ['Client', 'React web app', 'Photo upload, results dashboard, scan history'],
  ['API gateway', 'FastAPI (Python)', 'REST endpoints, validation, authentication'],
  ['Image pipeline', 'OpenCV + Pillow', 'Resize, normalise and quality-check the photo'],
  ['ML inference', 'TensorFlow models', 'Disease model and soil model return predictions'],
  ['Knowledge and storage', 'JSON + SQLite', 'Treatments, soil-crop rules and saved scans'],
];

export const PLAN = [
  ['Requirements and UI design (Figma)', 1, 1, '#9aa4b1'], ['Data collection and preprocessing', 1, 2, '#9aa4b1'],
  ['Model training on Colab GPU', 3, 4, '#1f7a5c'], ['FastAPI backend and endpoints', 3, 5, '#2f4858'],
  ['React frontend', 4, 6, '#149eca'], ['Integration and knowledge base', 5, 6, '#8b5e3c'],
  ['Testing with real field photos', 7, 7, '#c98a1b'], ['Deployment, report and demo', 8, 8, '#111827'],
];

export const MILESTONES = [
  ['Review 1 · week 2', 'UI designs approved, data ready'],
  ['Review 2 · week 6', 'Working app, both models live'],
  ['Final · week 8', 'Deployed, tested, documented'],
];

export const ROLES = [
  ['FE', 'Frontend lead', ['React UI and components', 'Responsive design', 'API integration'], ['React', 'Tailwind']],
  ['BE', 'Backend lead', ['FastAPI services', 'Database and auth', 'Deployment'], ['FastAPI', 'Docker']],
  ['ML', 'ML lead', ['Model training and tuning', 'Accuracy reports', 'Model serving'], ['TensorFlow', 'Colab']],
  ['QA', 'Data and QA lead', ['Datasets and knowledge base', 'Testing and validation', 'Docs and presentation'], ['Python', 'GitHub']],
];

export const ADVANTAGES = [
  'Instant answers, no expert needed',
  'Two products in one: disease and soil',
  'Transparent: shows confidence, not just a label',
  'Low cost: open-source stack, free hosting tiers',
  'Scalable: API-first design ready for a mobile app',
];

export const RISKS = [
  ['Field photos are messier than dataset photos', 'Data augmentation, plus testing on our own field photos'],
  ['Model only knows the classes it was trained on', 'Confidence threshold: low scores say "not sure" instead of guessing'],
  ['Blurry or dark photos reduce accuracy', 'Image quality check and in-app photo guidance'],
  ['A photo cannot replace a full lab soil test', 'Positioned as a fast first estimate, with lab testing suggested'],
];

export const FUTURE = [
  ['4915', 'Mobile app', 'React Native app with an offline TensorFlow Lite model for areas with no internet.'],
  ['41656', 'Regional languages', 'Telugu and Hindi interface with voice output for every result.'],
  ['47274', 'Smart alerts', 'Weather API integration to warn farmers before disease risk rises.'],
];

// ---------- Soil section pages ----------

export const SOIL_PAIN = [
  ['No quick test.', 'A lab soil test takes days or weeks and needs a sample sent away.'],
  ['Crops chosen by habit.', 'Most farmers repeat last season\'s crop instead of matching the soil.'],
  ['Wasted water and fertiliser.', 'The wrong care for a soil type costs money and lowers the yield.'],
];

export const SOIL_FLOW = [
  ['Capture', 'Soil photo', 'Farmer uploads a clear, top-down photo of the soil'],
  ['Quality check', 'OpenCV', 'Rejects blurry, dark or cluttered photos'],
  ['Preprocess', 'Pillow + NumPy', 'Crop, resize to 224 × 224, normalise colour'],
  ['Classify', 'MobileNetV2 (TensorFlow)', 'Transfer-learned CNN predicts 1 of 6 soil types'],
  ['Advise', 'JSON knowledge base', 'Soil-crop rules add crops and care tips'],
];

// Relative ratings 1 (low) to 5 (high), simplified from standard soil science references
export const SOIL_PROPS = [
  ['Water holding', 'How much moisture the soil keeps after rain or irrigation. High means less frequent watering.', [3, 5, 2, 2, 5, 1]],
  ['Drainage', 'How fast extra water drains away. Poor drainage means waterlogging and root rot.', [4, 1, 4, 4, 1, 5]],
  ['Natural fertility', 'Nutrients already present, such as potash, lime and iron, before any fertiliser is added.', [5, 4, 2, 1, 4, 1]],
  ['Workability', 'How easy the soil is to plough and dig. Sticky or hard soils need the right timing.', [5, 2, 4, 3, 1, 5]],
];

export const LAB_VS_APP = [
  ['Time to result', 'Days to weeks', 'Under 2 seconds'],
  ['What you need', 'Sample, lab, trained staff', 'Any phone camera'],
  ['Output', 'Exact pH and N-P-K values', 'Soil type, crops and care tips'],
  ['Best for', 'Precise fertiliser planning', 'A fast first decision in the field'],
];

export const SOIL_PHOTO_TIPS = [
  'Shoot in daylight, without flash or deep shadow',
  'Clear away leaves, stones and roots first',
  'Hold the phone 20 to 30 cm above the soil',
  'Take the photo top-down, filling the frame',
];