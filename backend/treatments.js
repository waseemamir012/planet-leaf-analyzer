const treatments = {
    // === RICE DISEASES ===
    "Bacterialblight": {
        description: "Yellowing or wilting of leaf tips and margins. Common in rainy seasons.",
        actions: [
            "Use resistant varieties of rice.",
            "Avoid excessive Nitrogen fertilizers.",
            "Maintain clean irrigation and drainage.",
            "Apply copper-based bactericides if infection is severe."
        ]
    },
    "Blast": {
        description: "Spindle-shaped lesions with grey centers and brown borders. One of the most destructive rice diseases.",
        actions: [
            "Avoid drought stress; maintain uniform flooding.",
            "Apply fungicides (e.g., Tricyclazole) at late boot stage.",
            "Avoid excessive nitrogen application.",
            "Destroy infected crop residue after harvest."
        ]
    },
    "Brownspot": {
        description: "Small, oval, dark brown spots on leaves. Often indicates soil nutrient deficiency.",
        actions: [
            "Correct soil nutrient deficiencies (especially Potassium).",
            "Treat seeds with fungicides before planting.",
            "Improve water management and soil health."
        ]
    },
    "Tungro": {
        description: "Viral disease causing stunting and yellow-orange leaf discoloration. Spread by leafhoppers.",
        actions: [
            "Use resistant varieties.",
            "Synchronize planting times with neighboring farmers.",
            "Control green leafhopper vectors using light traps or insecticides.",
            "Plow under infected stubble immediately after harvest."
        ]
    },

    // === GUAVA DISEASES ===
    "Disease Free": {
        description: "The guava leaf is healthy and showing no signs of disease.",
        actions: [
            "Maintain regular preventive care.",
            "Ensure the plant has adequate water and nutrients.",
            "Continue monitoring for any changes in leaf color."
        ]
    },
    "Phytopthora": {
        description: "Fungal disease causing dark, water-soaked spots on leaves.",
        actions: [
            "Improve soil drainage around the plant.",
            "Apply appropriate fungicides to the leaves.",
            "Remove and destroy heavily infected leaves."
        ]
    },
    "Red rust": {
        description: "Algal parasite causing orange-brown velvety spots on leaves.",
        actions: [
            "Prune overcrowded branches to improve air circulation.",
            "Apply copper-based fungicides/algicides.",
            "Reduce nitrogen fertilizer during active infection."
        ]
    },
    "Scab": {
        description: "Fungal infection causing dark, corky lesions on the leaf surface.",
        actions: [
            "Apply fungicides early in the growing season.",
            "Remove fallen leaves to reduce inoculum.",
            "Choose resistant varieties for new plantings."
        ]
    },
    "Styler and Root": {
        description: "Serious condition affecting the structural integrity and nutrient absorption of the plant.",
        actions: [
            "Check soil moisture levels; avoid overwatering.",
            "Apply root-reinforcing nutrients or treatments.",
            "Consult a local agricultural expert for systemic fungicides."
        ]
    },

    // === MANGO DISEASES ===
    "Anthracnose": {
        description: "Fungal disease causing dark, sunken lesions on leaves and twigs.",
        actions: [
            "Prune infected leaf-bearing branches and destroy them.",
            "Apply copper-based fungicides during rainy seasons.",
            "Improve air circulation around the canopy."
        ]
    },
    "Bacterial Canker": {
        description: "Necrotic spots on leaves, often with yellow halos.",
        actions: [
            "Sterilize pruning tools between uses.",
            "Avoid overhead irrigation to prevent leaf-to-leaf spread.",
            "Apply streptomycin or copper sprays regularly."
        ]
    },
    "Cutting Weevil": {
        description: "Insects (beetles) that cut new leaves, leaving only the midrib.",
        actions: [
            "Collect and destroy fallen cut leaves from the ground.",
            "Apply recommended insecticides during leaf flush growth.",
            "Maintain orchard cleanliness."
        ]
    },
    "Die Back": {
        description: "Drying of leaf-bearing twigs from top downwards.",
        actions: [
            "Prune affected twigs 2-3 inches below the site of infection.",
            "Seal pruning wounds with Bordeaux paste or fungicide.",
            "Improve soil drainage and tree health."
        ]
    },
    "Gall Midge": {
        description: "Pests that cause small, raised swellings (galls) on leaf surfaces.",
        actions: [
            "Prune and burn infested leaves and shoots.",
            "Apply soil insecticides to kill larvae.",
            "Encouraging natural predators like spiders and ladybugs."
        ]
    },
    "Powdery Mildew": {
        description: "White powdery fungal growth on leaves and young shoots.",
        actions: [
            "Apply wettable sulfur or systemic fungicides.",
            "Prune dense canopies to improve sunlight penetration.",
            "Monitor early in the new leaf growth season."
        ]
    },
    "Sooty Mould": {
        description: "Black soot-like fungus growing on leaf surfaces.",
        actions: [
            "Control sap-sucking insects (aphids, mealybugs) on leaves.",
            "Wash leaves with mild soapy water or starch sprays.",
            "Apply copper fungicides to prevent further growth."
        ]
    },

    // === CITRUS DISEASES ===
    "Black spot": {
        description: "Fungal infection causing dark, sunken spots on leaves.",
        actions: [
            "Remove and destroy fallen leaves.",
            "Apply fungicides during late spring/early summer.",
            "Improve air circulation."
        ]
    },
    "canker": {
        description: "Bacterial disease causing raised, corky lesions on leaves.",
        actions: [
            "Prune and burn infected shoots.",
            "Apply copper-based sprays.",
            "Disinfect tools properly."
        ]
    },
    "greening": {
        description: "Lethal bacterial disease causing yellowing and dieback.",
        actions: [
            "Control Psyllid insect vectors.",
            "Remove infected trees to prevent spread.",
            "Use disease-free nursery stock."
        ]
    },
    "Melanose": {
        description: "Fungal disease causing small, brown, raised spots (sandpaper texture).",
        actions: [
            "Prune dead wood from the canopy.",
            "Apply copper fungicides after bloom.",
            "Avoid overhead irrigation."
        ]
    },
    "healthy": {
        description: "Your plant appears to be in great condition!",
        actions: [
            "Maintain regular watering and fertilization.",
            "Monitor weekly for early signs of pests.",
            "Keep the surrounding area free of weeds."
        ]
    },

    // === TOMATO DISEASES ===
    "Tomato_Bacterial_spot": {
        description: "Dark, water-soaked spots on leaves that turn brown.",
        actions: [
            "Avoid overhead watering.",
            "Use copper-based bactericides.",
            "Practice crop rotation."
        ]
    },
    "Tomato_Early_blight": {
        description: "Concentric rings on older leaves, causing yellowing.",
        actions: [
            "Remove infected lower leaves.",
            "Apply fungicides regularly.",
            "Mulch around the base of the plant."
        ]
    },
    "Tomato_Late_blight": {
        description: "Rapidly spreading greyish-green lesions on leaves.",
        actions: [
            "Apply preventive fungicides.",
            "Ensure good spacing for airflow.",
            "Destroy infected plants immediately."
        ]
    },
    "Tomato_Leaf_Mold": {
        description: "Olive-green to yellow spots on the upper leaf surface.",
        actions: [
            "Reduce humidity in greenhouses.",
            "Apply appropriate fungicides.",
            "Improve ventilation."
        ]
    },
    "Tomato_Septoria_leaf_spot": {
        description: "Small, circular spots with dark borders and grey centers.",
        actions: [
            "Keep leaves dry.",
            "Apply fungicides at first sign.",
            "Remove crop debris."
        ]
    },
    "Tomato__Target_Spot": {
        description: "Light brown spots with concentric circles (target-like).",
        actions: [
            "Apply protective fungicides.",
            "Improve drainage.",
            "Avoid wounding plants."
        ]
    },
    "Tomato__Tomato_mosaic_virus": {
        description: "Mottled green and yellow patterns on leaves.",
        actions: [
            "Control aphids and whiteflies.",
            "Wash hands before handling plants.",
            "Remove and burn infected plants."
        ]
    },
    "Tomato__Tomato_YellowLeaf__Curl_Virus": {
        description: "Upward curling and yellowing of leaf margins.",
        actions: [
            "Control whitefly populations.",
            "Use reflective mulches.",
            "Plant resistant varieties."
        ]
    },
    "Tomato_Spider_mites_Two_spotted_spider_mite": {
        description: "Stippling, yellowing, and webbing on leaves.",
        actions: [
            "Boost humidity (misting).",
            "Apply miticides or neem oil.",
            "Attract predatory mites."
        ]
    },
    "Tomato_healthy": {
        description: "Your plant appears to be in great condition!",
        actions: [
            "Maintain regular watering and fertilization.",
            "Monitor weekly for early signs of pests.",
            "Keep the surrounding area free of weeds."
        ]
    },

    // === COMMON ===
    "Healthy": {
        description: "Your plant appears to be in great condition!",
        actions: [
            "Maintain regular watering and fertilization.",
            "Monitor weekly for early signs of pests.",
            "Keep the surrounding area free of weeds."
        ]
    }
};

if (typeof module !== 'undefined') module.exports = treatments;
