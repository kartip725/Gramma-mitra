// Comprehensive Knowledge Base with Dummy Data
const knowledgeBase = {
    agriculture: {
        keywords: ['crop', 'harvest', 'soil', 'fertilizer', 'seed', 'farming', 'weather', 'irrigation', 'pest', 'yield', 'farm', 'paddy', 'wheat', 'sugarcane'],
        prompts: {
            'increase crop yield': "To increase crop yield by 20-30%, follow these steps:\n1. Conduct soil testing to determine nutrient levels\n2. Use NPK fertilizers in recommended ratios (12:32:16 for most crops)\n3. Plant improved seed varieties suited to your region\n4. Maintain proper spacing between plants (typically 20-30cm)\n5. Irrigate regularly - 4-6 times per season depending on rainfall\n6. Apply mulching to retain soil moisture\n7. Monitor and control pests using organic methods\nEstimated cost: ₹5,000-8,000 per acre. Expected return: ₹25,000-35,000 per acre.",
            'pest control': "Natural pest control methods:\n• Neem oil spray (1 spray per week) for insects - cost ₹200-300 per liter\n• Release beneficial insects like ladybugs\n• Crop rotation - alternate crops every year\n• Manual removal of affected plants\n• Use yellow/blue sticky traps for monitoring\n• Spray water solution of soap and chili powder\nDo NOT use banned pesticides. Consult local agricultural officer for specific pest identification.",
            'soil preparation': "Proper soil preparation steps:\n1. Test soil pH (ideal: 6.0-7.5 for most crops)\n2. Add 10 tons of farm manure per acre\n3. Mix lime if soil is acidic\n4. Plough 2-3 times before planting\n5. Add green manure crops 45 days before main crop\n6. Ensure drainage in rainy areas\nExpected soil improvement: 2-3 years. Investment: ₹3,000-4,000 per acre.",
            'irrigation schedule': "Optimal irrigation schedule by season:\n▪ Summer crops: Every 7-10 days (8-10 irrigations total)\n▪ Monsoon crops: 2-3 supplementary irrigations\n▪ Winter crops: Every 15-20 days (3-4 irrigations total)\nWater requirement: 40-60cm per crop cycle\nBest time to water: 4-6 AM or 6-8 PM to reduce evaporation loss by 30%.",
            'organic farming': "Steps to start organic farming:\n1. Certify as organic farmer (₹2,000-3,000 at state agriculture dept)\n2. Maintain 3-year record of non-chemical usage\n3. Use certified organic seeds\n4. Create compost pit with 1:1 ratio of crop residue to manure\n5. Apply vermicompost (25 tons per acre per year)\n6. Sell at 30-50% premium over regular prices\nInitial investment: ₹10,000. Annual profit increase: 25-40%."
        },
        responses: [
            "For better crop yield, ensure proper soil testing and use balanced fertilizers. Rotate crops annually to maintain soil health.",
            "To control pests naturally, use neem oil spray or introduce beneficial insects. Avoid excessive pesticide use.",
            "Proper irrigation timing is crucial. Water during early morning or evening to reduce evaporation.",
            "Use organic compost to improve soil fertility. Mix crop residue with animal manure for better results.",
            "Monitor weather patterns and choose crops suitable for your climate zone. Seek guidance from agricultural extension centers."
        ]
    },
    health: {
        keywords: ['disease', 'health', 'sanitation', 'water', 'medicine', 'medical', 'hygiene', 'vaccine', 'clean', 'fever', 'diarrhea', 'cough'],
        prompts: {
            'common diseases': "Common village diseases and prevention:\n1. Malaria - Use mosquito nets, apply repellent, drain stagnant water\n2. Diarrhea - Boil drinking water, practice hand hygiene\n3. Respiratory infections - Avoid smoke, maintain ventilation\n4. Skin diseases - Keep body clean, use sulfur powder for itch\n5. Typhoid - Get vaccinated (₹300-500), boil water\n6. Dengue - Use mosquito protection, empty water containers\nCost of prevention: ₹500-1,000 per year per person.",
            'water safety': "Safe drinking water checklist:\n✓ Boil for 10 minutes before drinking\n✓ Store in clean, covered containers\n✓ Clean storage containers monthly with chlorine tablets (₹50/10 tablets)\n✓ Use filters for initial sediment removal\n✓ Add chlorine if water source is doubtful (1 tablet per 20L)\n✓ Access nearby health center for water testing\nEstimated cost: ₹2,000-3,000 annual for family of 5.",
            'vaccination schedule': "Government vaccination programs (FREE):\n• Birth to 6 years: BCG, DPT, Polio, Hepatitis B, MMR, JE\n• Age 10: Tetanus, other boosters\n• Age 16+: Tetanus booster every 10 years\n• Pregnant women: TT vaccination in 1st & 2nd trimester\nSchedule: ASHA workers conduct monthly camps. Mark on calendar in your Gram Panchayat.",
            'hygiene practices': "Daily hygiene routine (Low cost):\n1. Bathe with soap daily - cost ₹30-50/month\n2. Wash hands with soap before eating & after toilet - use ₹5 soap bar for month\n3. Cut nails weekly to prevent infections\n4. Wash clothes daily to prevent skin diseases\n5. Use toilets, not open defecation\n6. Keep kitchen and food storage clean\n7. Use separate towels for each family member\nBenefit: Reduce illness by 50%, save ₹500-1,000/month in medicines.",
            'first aid': "Basic first aid for home emergencies:\n• Cuts/wounds: Wash with soap & water, apply bandage\n• Burns: Cool with water for 10-15 minutes, apply honey\n• Sprains: Rest, apply ice/cold water for 20 minutes\n• Fever: Drink warm water, take paracetamol (₹2-3 per tablet)\n• Diarrhea: Drink ORS (Oral Rehydration Solution - ₹5-10/packet)\n• Poisoning: Drink lots of water, rush to hospital\nFirst aid kit cost: ₹200-300 for basic supplies."
        },
        responses: [
            "Maintain proper sanitation: Use clean drinking water, wash hands regularly, and keep surroundings clean.",
            "For common illnesses, consult local health center. Severe symptoms require immediate medical attention.",
            "Vaccinations protect against serious diseases. Visit ASHA workers or local health clinics for vaccination programs.",
            "Boil water before drinking in areas with contamination issues. Use water purification tablets if needed.",
            "Practice personal hygiene: Bathe daily, keep food covered, and dispose of waste properly."
        ]
    },
    education: {
        keywords: ['school', 'education', 'student', 'learning', 'teacher', 'exam', 'scholarship', 'course', 'training', 'college', 'certificate'],
        prompts: {
            'scholarships': "Available scholarship programs:\n1. SC/ST scholarships: Up to ₹10,000/year from state\n2. OBC scholarships: ₹5,000-8,000/year\n3. EBC scholarships: ₹3,000-5,000/year\n4. Merit-based: ₹1,000-3,000/year for top students\n5. Post-matric scholarship: Covers 75% of tuition fees\n6. National Scholarship Portal: Online application\nApplication deadline: Usually June-July. Apply through school.\nRequired documents: Income certificate, caste certificate, bank passbook.",
            'skill training': "Government skill training programs:\n▪ ITI courses: 6 months to 2 years, FREE to poor families\n▪ Pradhan Mantri Kaushal Vikas Yojana (PMKVY): Free training + ₹8,000 stipend\n▪ DDU-GKY: 3-month courses with ₹1,500 monthly stipend\n▪ NRLM training: Self Help Group formation, ₹2,000-5,000 support\nAvailable trades: Electrician, Plumbing, Carpentry, Mobile Repair, Tailoring, Hospitality\nPlacement success rate: 40-60%. Register at nearest ITDA office.",
            'mid day meal scheme': "Mid Day Meal Benefits:\n✓ FREE hot meal to all school children daily\n✓ Contains 450 calories & 12g protein for primary\n✓ 700 calories & 20g protein for secondary\n✓ Improves attendance by 20-30%\n✓ Covers 230 days per year\n✓ Menu includes rice, dal, vegetables, oil\nNo hidden charges. If meal is poor quality, complain to Block Office.\nEnrollment: Talk to school principal, no forms needed.",
            'online learning': "FREE online education platforms:\n1. DIKSHA: ₹0 - Videos for all classes, in regional languages\n2. Khan Academy: ₹0 - Math & Science tutorials\n3. SWAYAM: ₹0 - College-level courses\n4. E-Pathshala: ₹0 - NCERT textbooks & videos\n5. YouTube educational channels: ₹0\nAll require basic internet (plans from ₹50/month)\nData usage: 100-300 MB per hour of video\nBest time: Evening 6-8 PM for stable connection.",
            'vocational courses': "Vocational course options near village:\n• Carpentry - 6 months, ₹0 (free), tools cost ₹2,000\n• Tailoring - 3 months, ₹0-500, machine cost ₹5,000-8,000\n• Plumbing - 4 months, ₹0, ₹500/month income expected\n• Mobile repair - 3 months, ₹1,000-2,000, ₹5,000-8,000 investment\n• Welding - 6 months, ₹500, ₹8,000-12,000 investment\nAverage income after training: ₹8,000-15,000/month\nRegister at: Local ITI, Panchayat office, or SCERT"
        },
        responses: [
            "Encourage children to attend school regularly. Education is key to breaking poverty cycles.",
            "Check for scholarship programs available for SC/ST/OBC students and economically weaker sections.",
            "Skill training programs are available through ITIs and vocational centers. Contact local government offices.",
            "Mid Day Meal scheme provides free meals to school children. Ensure children are enrolled.",
            "Use online educational platforms like DIKSHA and Khan Academy for supplementary learning resources."
        ]
    },
    water: {
        keywords: ['water', 'well', 'bore', 'tank', 'supply', 'drought', 'conservation', 'harvesting', 'pipeline', 'bore well', 'hand pump'],
        prompts: {
            'rainwater harvesting': "Rainwater harvesting system setup:\n1. Rooftop area calculation: Length × Width (in sq.m)\n2. Gutters: Use PVC pipes, ₹100-150 per meter\n3. Filters: Sand & gravel bed, cost ₹1,000-2,000\n4. Storage tank: 10,000-50,000L capacity, ₹2,000-8,000\n5. Piping: PVC pipes, ₹50-80 per meter\n6. Maintenance: Annual cleaning cost ₹500\nTotal cost: ₹8,000-15,000\nWater saved annually: 400,000-800,000 liters (for average house)\nSubsidy available: Up to 50% from state government.",
            'water conservation': "Water conservation techniques:\n1. Fix leaking taps (save 15-20 liters/day per tap)\n2. Use buckets instead of showers (save 30-50 liters/bath)\n3. Recycle water for gardening\n4. Mulching in fields (save 25-30% irrigation water)\n5. Drip irrigation (save 40-60% water vs flood irrigation)\n6. Timing: Water early morning or evening\nMonthly water bill reduction: 25-40%\nExample: Family of 5 saves ₹200-400/month.",
            'bore well': "Bore well drilling process:\n1. Location selection: Consult geologist (free at Block Office)\n2. Depth: Usually 200-500 feet in villages\n3. Drilling cost: ₹3,000-5,000 per 100 feet = ₹6,000-25,000\n4. Casing & pipes: ₹3,000-5,000\n5. Hand pump: ₹2,000-3,000\n6. Maintenance: Annual cleaning ₹500\nTotal cost: ₹15,000-35,000\nSubsidy: 50% available for SC/ST families. Apply at Panchayat.\nWater yield: 50-500 liters/day depending on season.",
            'water testing': "FREE water testing service:\n1. Where: Block Health Officer's lab (usually free)\n2. What to test: Bacteria, pH, hardness, arsenic\n3. Process: Collect 500mL in clean bottle, take to lab\n4. Results: In 2-3 days\n5. Treatment options if needed:\n   - Boiling: ₹0\n   - Chlorine tablets: ₹50-100\n   - RO purifier: ₹4,000-8,000\nTestings per year: At least 2 (monsoon & summer)\nCost: FREE from government lab.",
            'water committees': "Village Water Committee benefits:\n✓ Fair water distribution\n✓ Maintenance of pipes & pumps\n✓ Conflict resolution\n✓ Subsidy access for repairs\n✓ Awareness programs\nHow to join:\n1. Attend Gram Sabha meeting\n2. Volunteer for committee\n3. 3-4 regular meetings per month\n4. Nominal contribution: ₹100-200/family/year\nRevenue collection: ₹5,000-10,000/month for maintenance."
        },
        responses: [
            "Install rainwater harvesting systems to store water during monsoons for dry seasons.",
            "Repair leaking pipes and taps to save water. Check underground pipes for leaks regularly.",
            "Dig wells in suitable locations considering groundwater levels. Get help from water resource department.",
            "During droughts, use water judiciously. Prioritize drinking and cooking water.",
            "Join village water committees to ensure fair distribution and maintenance of water systems."
        ]
    },
    infrastructure: {
        keywords: ['road', 'bridge', 'electricity', 'power', 'street', 'building', 'construction', 'repair', 'transport', 'light', 'connection'],
        prompts: {
            'road repair': "How to get road repaired:\n1. Collect photos/videos of damage with GPS location\n2. Write complaint with: location, damage extent, affected people count\n3. Submit at: Panchayat office (free), copy to Block office\n4. Follow up after 15 days\n5. Use CPGRAMS portal (online): cpgrams.gov.in - mention complaint number\nRepair timeline: Usually 30-60 days\nCost to you: ₹0 (government funds)\nIf no action: Escalate to Chief Minister's office.\nExample cost: Road repair ₹1,000-2,000 per sq.meter.",
            'electricity connection': "Process for new electricity connection:\n1. Visit nearest DISCOM office with ID, address proof\n2. Fill form & submit with ₹100-500 application fee\n3. Inspection: Officer visits your home\n4. Approval: Usually within 7-10 days\n5. Meter installation: ₹500-1,000 (refundable)\n6. Monthly bill: ₹200-500 average for village family\nDocument needed: Aadhar, voter ID, electricity bill (if existing)\nSubsidy: Free for poor families (check SAUBHAGYA scheme)\nMonthly cost: ₹0-300 for first 50 units, then ₹5-8 per unit.",
            'housing scheme': "Pradhan Mantri Awas Yojana (PMAY) details:\n▪ For: EWS (economic weaker section) & LIG families\n▪ Assistance: Up to ₹1 lakh grant + bank loan\n▪ House size: 25-30 sq.meters\n▪ Cost per house: ₹1,50,000-2,50,000 (government pays ₹1-1.5L)\n▪ Application: Through Panchayat or PMAY portal\n▪ Timeline: Selection to completion 18-24 months\nEligibility: Annual income < ₹3 lakhs for EWS\nDocuments: Income cert, ID, bank account, land ownership.\nBenefit: Own house on affordable EMI.",
            'street lights': "Install street lights in village:\n1. Demand: Gram Sabha passes resolution\n2. Application: Submit to Panchayat with:\n   - No. of lights needed\n   - Locations (GPS preferred)\n   - Expected beneficiaries\n3. Survey: Official identifies suitable spots\n4. Cost: ₹2,000-4,000 per light\n5. Installation: Usually 4-8 weeks\n6. Maintenance: Free for first year, then ₹50-100/month\nFunding sources: MNREGA, state budget, CSR funds\nMonthly electricity cost: ₹20-30 per light\nBrightness: 50-80 watts LED recommended.",
            'construction permit': "How to get building permission:\n1. Prepare: Sketch/design of building\n2. Apply at: Gram Panchayat/Municipal Corp with:\n   - Land deed/certificate\n   - Site plan\n   - Building design\n   - Ownership proof\n3. Fee: ₹100-500 depending on size\n4. Inspection: Officer inspects proposed site\n5. Approval: Within 15-30 days\n6. Validity: 18 months from approval\nCost of construction: ₹500-800 per sq.ft in villages\nExample: 500 sq.ft house = ₹2,50,000-4,00,000\nAvoid: Building without permission (₹50,000 fine possible)"
        },
        responses: [
            "For road damage, file complaints with the Panchayat or Municipal Corporation with photographic evidence.",
            "Check with electricity department for line losses and meter readings. Apply for new connections through their office.",
            "Use government schemes like PMAY for housing construction. Visit the local tehsil office for details.",
            "Street lights can be installed through village panchayat funds. Attend Gram Sabha meetings to voice your needs.",
            "Report infrastructure issues on government portals like CPGRAMS for faster resolution."
        ]
    },
    employment: {
        keywords: ['job', 'work', 'employment', 'wage', 'labor', 'skill', 'income', 'mgnrega', 'training', 'business', 'self-employed'],
        prompts: {
            'mgnrega': "MGNREGA (Mahatma Gandhi National Rural Employment Guarantee Act):\n✓ 100 days guaranteed work per year at minimum wage\n✓ Current wage: ₹200-250/day (varies by state)\n✓ For: Rural poor, both men & women eligible\n✓ Work type: Road, bund construction, plantation, water works\n✓ No job? Get ₹200/day unemployment allowance\nHow to register:\n1. Visit nearest Panchayat\n2. Provide: Name, Aadhar, address, bank details\n3. Get MGNREGA card (FREE)\n4. Apply for work anytime\nAnnual income: 100 days × ₹200 = ₹20,000 minimum\nBenefit: Free employment + skill development.",
            'skill training': "Government skill programs with stipends:\n▪ DDU-GKY: 3-month courses, ₹1,500/month stipend\n▪ PMKVY: Training + ₹8,000 completion bonus\n▪ ITI: 6 months-2 years, FREE for below poverty line\n▪ NRLM: SHG formation, ₹2,000-5,000 support\nTrades available:\n- Electrician: ₹400-600/day after training\n- Plumbing: ₹300-500/day\n- Mobile repair: ₹500-800/day\n- Tailoring: ₹5,000-8,000/month from home\n- Carpentry: ₹400-700/day\nRegistration: Block office or ITDA, usually FREE\nPlacement help: 40-60% candidates get jobs.",
            'shg business': "Self Help Group (SHG) benefits:\n1. Formation: 10-15 women group, ₹500 registration\n2. Training: FREE on business skills & product making\n3. Loan: Access to ₹1-5 lakh at 7-8% interest\n4. Subsidy: 30-40% of investment as grant\n5. Savings group: ₹100-500/month, earn interest\nBusiness ideas:\n- Tailoring: ₹10,000 investment, ₹8,000/month income\n- Soap/detergent making: ₹5,000 investment, ₹5,000/month\n- Pickle making: ₹8,000 investment, ₹6,000/month\n- Rope making: ₹3,000 investment, ₹4,000/month\nHow to join: Contact ASHA worker or Panchayat.",
            'job opportunities': "Common job opportunities in villages:\n▪ Government jobs: Data entry, teacher, ASHA worker\n▪ Private sector: Shop assistant, factory worker, truck driver\n▪ Seasonal: Agricultural labor, construction (₹300-500/day)\n▪ Online: Data entry (₹5,000-10,000/month), content writing\n▪ Self-employed: Tailoring, mobile repair, vegetable vending\nHow to search:\n1. Employment exchange: FREE job list (visit office)\n2. Online: Naukri.com, Freshers.com (₹0 registration)\n3. Newspaper: Daily job listings\n4. Connections: Ask local businesses\nSalary range: ₹8,000-15,000/month for village jobs.",
            'business startup': "Steps to start village business:\n1. Identify need: What people need but unavailable?\n2. Capital: ₹5,000-50,000 (from savings/loan)\n3. Registration: Aadhar card at Panchayat (FREE)\n4. Loan: Apply at bank (50% subsidy available)\n5. Training: FREE from MUDRA scheme\nEasy businesses:\n- Grocery store: ₹20,000 investment, ₹3,000/month profit\n- Phone recharge shop: ₹5,000 investment, ₹2,000/month\n- Vegetable vending: ₹3,000 investment, ₹2,000/month\n- Stationery shop: ₹10,000 investment, ₹2,500/month\nBreak-even: Usually 6-12 months"
        },
        responses: [
            "Register for MGNREGA (Mahatma Gandhi National Rural Employment Guarantee Act) to get 100 days of guaranteed work.",
            "Attend skill training programs offered by DDU-GKY and other government schemes for employment.",
            "Join SHGs (Self Help Groups) to access micro-credit for starting small businesses.",
            "Check local job portals and employment exchanges for available opportunities.",
            "Learn new skills through online platforms. Many vocational programs are free or subsidized."
        ]
    },
    govt: {
        keywords: ['scheme', 'government', 'benefit', 'subsidy', 'pension', 'loan', 'grant', 'allowance', 'policy', 'assistance'],
        prompts: {
            'pm kisan': "PM Kisan Samman Nidhi Scheme:\n▪ For: All farmers (small, marginal, large)\n▪ Benefit: ₹6,000/year in 3 installments (₹2,000 each)\n▪ Payment: April, August, December\n▪ Eligibility: Landowner with cultivable land\nHow to register:\n1. Visit Panchayat with: ID, bank account passbook\n2. Provide: Land records, bank details\n3. Form filled at Panchayat\n4. Verification: Usually within 1 week\n5. First payment: Within 2-3 months\nDocuments needed: Land deed, Aadhar, bank account\nStatus check: https://pmkisan.gov.in\nTotal benefit: ₹6,000/year = ₹60,000 over 10 years",
            'ayushman bharat': "Ayushman Bharat - Prime Minister Health Scheme:\n✓ Coverage: ₹5 lakh health insurance per family/year\n✓ For: Poor families listed in SECC database\n✓ Facilities: Free treatment in empaneled hospitals\n✓ Diseases covered: 1,350+ medical procedures\n✓ Family size: Up to 5 members\nHow to use:\n1. Get Ayushman card from health center (₹0 cost)\n2. Go to empaneled hospital\n3. Show card at admission\n4. Treatment FREE (government pays hospital)\n5. No documents needed during treatment\nDocument for card: Aadhar card\nBenefits: Hospitalization, surgery, medicines covered\nNo limit on number of treatments per year.",
            'awas yojana': "Pradhan Mantri Awas Yojana (Housing):\n▪ For: Poor families without pucca house\n▪ Assistance: ₹1 lakh cash grant from government\n▪ Total cost: ₹1.5-2.5 lakhs (you pay ₹50,000-1.5L)\n▪ House size: 25-30 sq.meters\n▪ Timeline: Selection to key handover 18-24 months\nEligibility:\n- Annual income < ₹3 lakhs (EWS)\n- No house in India\n- Head female preferred\nHow to apply:\n1. Contact Panchayat with: ID, income certificate, land\n2. Community verification\n3. Final selection: Merit-based or lottery\n4. Construction: Contractor builds\nBenefit: Own house on affordable cost",
            'jan dhan yojana': "Pradhan Mantri Jan Dhan Yojana (PMJDY):\n✓ Zero-balance bank accounts for everyone\n✓ Free debit card worth ₹100\n✓ ₹1 lakh life insurance (accidental death)\n✓ ₹30,000 disability insurance\n✓ Overdraft up to ₹5,000 after 6 months\nHow to open account:\n1. Visit any bank with Aadhar card\n2. No minimum balance required\n3. No monthly charge\n4. Account opened in 30 minutes\n5. Debit card in 2-3 weeks\nBenefits: Government cash transfers, insurance, savings\nNo fees: Completely FREE to use",
            'pensions': "Government pension schemes:\n1. Old Age Pension: ₹500-1,000/month, age 60+\n2. Widow Pension: ₹500-1,000/month for widows\n3. Disability Pension: ₹500-1,000/month if disabled\n4. Orphan Pension: ₹300-500/month for orphan children\nHow to apply:\n1. Collect required documents:\n   - Age proof (birth cert/school cert)\n   - Widow certificate or disability cert\n   - Bank account details\n   - 2-3 passport photos\n2. Submit at Panchayat/Tehsil\n3. Verification: Official checks (7-15 days)\n4. Approval: Usually within 1 month\n5. Payment: Direct to bank account\nAmount per year: ₹6,000-12,000 depending on type\nBenefit: Regular monthly income for elderly/needy"
        },
        responses: [
            "PM Kisan Samman: ₹6000/year direct to farmers' accounts in 3 installments. Register at your block office.",
            "Pradhan Mantri Awas Yojana: Free/subsidized housing for poor families. Check eligibility at gram panchayat.",
            "Ayushman Bharat: Free health insurance up to ₹5 lakhs per family. Get cards from health centers.",
            "PMJDY: Zero-balance bank accounts with insurance benefits. Open at nearest bank.",
            "Old age pension, widow pension, disability pension: Apply at gram panchayat with required documents."
        ]
    },
    other: {
        keywords: ['question', 'problem', 'help', 'issue', 'advice', 'solution', 'guidance'],
        prompts: {},
        responses: [
            "I'm here to help with various village problems. Please describe your specific issue for better assistance.",
            "You can ask about agriculture, health, education, water resources, infrastructure, employment, and government schemes.",
            "For issues not covered here, consult local authorities, Panchayat office, or community leaders.",
            "Share your problem clearly including location and affected people for more targeted solutions."
        ]
    }
};

// Track current category
let currentCategory = null;

// Chat history
let chatHistory = [];

// Function to detect category from user input
function detectCategory(text) {
    const lowerText = text.toLowerCase();
    
    for (const [category, data] of Object.entries(knowledgeBase)) {
        for (const keyword of data.keywords) {
            if (lowerText.includes(keyword)) {
                return category;
            }
        }
    }
    
    return 'other';
}

// Function to get response based on category
function getResponse(category, userMessage) {
    const categoryData = knowledgeBase[category];
    const lowerMessage = userMessage.toLowerCase();
    
    // Check if there's a specific prompt match
    if (categoryData.prompts) {
        for (const [prompt, response] of Object.entries(categoryData.prompts)) {
            // Check if user message contains key words from the prompt
            const promptWords = prompt.toLowerCase().split(' ');
            if (promptWords.some(word => lowerMessage.includes(word))) {
                return response;
            }
        }
    }
    
    // Fall back to random category response
    const responses = categoryData.responses;
    const randomIndex = Math.floor(Math.random() * responses.length);
    let response = responses[randomIndex];
    
    // For government schemes, add relevant information
    if (category === 'govt' && userMessage.toLowerCase().includes('more')) {
        response += "\n\nFor more details, visit your nearest gram panchayat, block office, or the official government website of your state.";
    }
    
    return response;
}

// Function to select category
function selectCategory(category) {
    currentCategory = category;
    
    // Update active button
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Show messages container
    document.getElementById('welcome-section').style.display = 'none';
    document.getElementById('messages-container').style.display = 'flex';
    
    // Add greeting message
    const categoryNames = {
        agriculture: '🌾 Agriculture',
        health: '🏥 Health & Sanitation',
        education: '📚 Education',
        water: '💧 Water & Resources',
        infrastructure: '🏗️ Infrastructure',
        employment: '💼 Employment',
        govt: '📋 Government Schemes',
        other: '💬 Other Issues'
    };
    
    addMessage(`How can I help you with ${categoryNames[category]}? Ask your specific question.`, 'bot');
    
    // Set input hints
    const hints = {
        agriculture: 'Try: "How to increase crop yield?" or "Pest control methods"',
        health: 'Try: "How to treat common diseases?" or "Sanitation tips"',
        education: 'Try: "Scholarship information" or "School enrollment"',
        water: 'Try: "Rainwater harvesting" or "Water conservation"',
        infrastructure: 'Try: "Road repairs" or "Electricity connection"',
        employment: 'Try: "Job opportunities" or "MGNREGA details"',
        govt: 'Try: "PM Kisan scheme" or "Ayushman Bharat"',
        other: 'Ask any village-related question'
    };
    
    document.getElementById('input-hints').textContent = hints[category];
}

// Function to handle sending messages
function sendMessage() {
    const input = document.getElementById('user-input');
    const message = input.value.trim();
    
    if (message === '') return;
    
    // Show messages container
    document.getElementById('welcome-section').style.display = 'none';
    document.getElementById('messages-container').style.display = 'flex';
    
    // Add user message
    addMessage(message, 'user');
    
    // Clear input
    input.value = '';
    input.focus();
    
    // Detect category if not already selected
    if (!currentCategory) {
        currentCategory = detectCategory(message);
        updateActiveCategory();
    }
    
    // Get and add bot response with slight delay (to simulate thinking)
    setTimeout(() => {
        const response = getResponse(currentCategory, message);
        addMessage(response, 'bot');
    }, 500);
    
    // Add to chat history
    chatHistory.push({
        user: message,
        bot: getResponse(currentCategory, message),
        timestamp: new Date()
    });
}

// Function to add message to chat
function addMessage(text, sender) {
    const container = document.getElementById('messages-container');
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    // Convert URLs to links and preserve formatting
    let displayText = text
        .replace(/https?:\/\/[^\s]+/g, url => `<a href="${url}" target="_blank">${url}</a>`)
        .replace(/\n/g, '<br>');
    
    contentDiv.innerHTML = displayText;
    
    const timeDiv = document.createElement('div');
    timeDiv.className = 'message-time';
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    timeDiv.textContent = time;
    
    messageDiv.appendChild(contentDiv);
    messageDiv.appendChild(timeDiv);
    
    container.appendChild(messageDiv);
    
    // Auto-scroll to bottom
    container.scrollTop = container.scrollHeight;
}

// Function to update active category button
function updateActiveCategory() {
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const categoryButtons = {
        agriculture: 0,
        health: 1,
        education: 2,
        water: 3,
        infrastructure: 4,
        employment: 5,
        govt: 6,
        other: 7
    };
    
    const buttons = document.querySelectorAll('.category-btn');
    if (buttons[categoryButtons[currentCategory]]) {
        buttons[categoryButtons[currentCategory]].classList.add('active');
    }
}

// Function to clear chat
function clearChat() {
    if (confirm('Clear all messages? This action cannot be undone.')) {
        document.getElementById('messages-container').innerHTML = '';
        document.getElementById('welcome-section').style.display = 'flex';
        document.getElementById('messages-container').style.display = 'none';
        document.getElementById('user-input').value = '';
        document.getElementById('input-hints').textContent = '';
        chatHistory = [];
        currentCategory = null;
        
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.remove('active');
        });
    }
}

// Function to handle Enter key
function handleKeyPress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

// Modal functions
function showAbout() {
    document.getElementById('about-modal').style.display = 'flex';
}

function closeAbout() {
    document.getElementById('about-modal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('about-modal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('user-input').focus();
    
    // Add initial welcome message
    const container = document.getElementById('messages-container');
    container.innerHTML = '';
});
