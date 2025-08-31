// DriveSense India - Conversation-First AI Car Subscription Platform

// Application Data with Corrected Images
const appData = {
    cars: [
        {
            id: 1,
            model: "Maruti Suzuki Dzire",
            brand: "Maruti Suzuki",
            bodyType: "Sedan",
            price: "₹6.5-11.5 Lakhs",
            mileage: "25.7 km/l",
            features: ["5-star Safety", "CNG Option", "Touchscreen"],
            subscription: "₹15,000-22,000/month",
            bestFor: ["Budget-conscious", "City driving", "Fuel efficiency"],
            seating: 5,
            imageUrl: "https://pplx-res.cloudinary.com/image/upload/v1756580459/pplx_project_search_images/ff976d4a1b60916b42c0b1be24e0d72e9fea05b1.png",
            description: "India's best-selling sedan with 5-star safety rating and excellent fuel economy"
        },
        {
            id: 2,
            model: "Hyundai Creta",
            brand: "Hyundai",
            bodyType: "SUV",
            price: "₹12-20 Lakhs",
            mileage: "17.4 km/l",
            features: ["Sunroof", "Ventilated Seats", "ADAS"],
            subscription: "₹28,000-42,000/month",
            bestFor: ["Families", "Premium features", "Highway driving"],
            seating: 5,
            imageUrl: "https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/88b20a88-2e4a-468a-a753-12989e70e4fd.png",
            description: "Popular mid-size SUV with panoramic sunroof and premium features"
        },
        {
            id: 3,
            model: "Tata Nexon",
            brand: "Tata",
            bodyType: "SUV",
            price: "₹8.5-15 Lakhs",
            mileage: "17.6 km/l",
            features: ["5-star Safety", "EV Available", "Connected Tech"],
            subscription: "₹20,000-28,000/month",
            bestFor: ["Safety priority", "Tech features", "Eco-friendly"],
            seating: 5,
            imageUrl: "https://pplx-res.cloudinary.com/image/upload/v1756580459/pplx_project_search_images/a15704dc1ca392afd95994d3275ab7045c8d7b24.png",
            description: "5-star GNCAP rated compact SUV with available electric variant"
        },
        {
            id: 4,
            model: "Maruti Swift",
            brand: "Maruti Suzuki",
            bodyType: "Hatchback",
            price: "₹6-10 Lakhs",
            mileage: "23.2 km/l",
            features: ["Sporty Design", "AMT Available"],
            subscription: "₹14,000-21,000/month",
            bestFor: ["Young professionals", "City parking", "Low maintenance"],
            seating: 5,
            imageUrl: "https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/915656cd-7294-466e-a086-4c02897fc063.png",
            description: "Popular premium hatchback with sporty design and efficient engine"
        },
        {
            id: 5,
            model: "Honda City",
            brand: "Honda",
            bodyType: "Sedan",
            price: "₹12-16 Lakhs",
            mileage: "17.8 km/l",
            features: ["Premium Interior", "Advanced Safety"],
            subscription: "₹28,000-40,000/month",
            bestFor: ["Premium sedan", "Comfort", "Brand reputation"],
            seating: 5,
            imageUrl: "https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/ee6632f0-1018-4457-a1d4-77fa1b003a7d.png",
            description: "Premium sedan with hybrid technology and advanced safety features"
        },
        {
            id: 6,
            model: "Mahindra XUV700",
            brand: "Mahindra",
            bodyType: "SUV",
            price: "₹14-26 Lakhs",
            mileage: "13.1 km/l",
            features: ["7-seater", "ADAS", "Premium Features"],
            subscription: "₹35,000-52,000/month",
            bestFor: ["Large families", "Long trips", "Premium SUV"],
            seating: 7,
            imageUrl: "https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/885ac20d-3643-4e19-9ef3-8c13f3a0de72.png",
            description: "Premium 7-seater SUV with advanced ADAS and luxury features"
        },
        {
            id: 7,
            model: "Tata Harrier",
            brand: "Tata",
            bodyType: "SUV",
            price: "₹15-24 Lakhs",
            mileage: "14.6 km/l",
            features: ["Panoramic Sunroof", "Premium Interior"],
            subscription: "₹35,000-50,000/month",
            bestFor: ["Premium SUV", "Spacious cabin", "Highway comfort"],
            seating: 5,
            imageUrl: "https://user-gen-media-assets.s3.amazonaws.com/gpt4o_images/2ec8e968-bfce-42ab-b771-f8dc32c75a59.png",
            description: "Premium SUV with Land Rover derived platform and panoramic sunroof"
        }
    ],
    
    states: {
        Karnataka: { under10L: 13, above10L: 18, cities: ["Bengaluru", "Mysuru", "Mangaluru"] },
        Maharashtra: { under10L: 11, above10L: 13, cities: ["Mumbai", "Pune", "Nagpur"] },
        Delhi: { under10L: 10, above10L: 12.5, cities: ["New Delhi"] },
        "Tamil Nadu": { under10L: 10, above10L: 15, cities: ["Chennai", "Coimbatore", "Madurai"] },
        Gujarat: { under10L: 6, above10L: 12, cities: ["Ahmedabad", "Surat", "Vadodara"] },
        "Uttar Pradesh": { under10L: 8, above10L: 10, cities: ["Lucknow", "Kanpur", "Ghaziabad"] },
        Telangana: { under10L: 12, above10L: 13, cities: ["Hyderabad", "Warangal"] },
        "West Bengal": { under10L: 10, above10L: 13, cities: ["Kolkata", "Howrah"] }
    },

    recommendationLogic: {
        budget: {
            under15k: ["Swift", "Dzire"],
            "15k-25k": ["Dzire", "Nexon", "Swift"],
            "25k-35k": ["Creta", "City", "Nexon"],
            "35k-50k": ["XUV700", "Harrier", "Creta"]
        },
        familySize: {
            "1-2": ["Swift", "City", "Dzire"],
            "3-4": ["Dzire", "Creta", "Nexon"],
            "5-7": ["XUV700", "Harrier", "Creta"]
        },
        fuelPreference: {
            efficiency: ["Dzire", "Swift"],
            features: ["Creta", "City", "XUV700"],
            safety: ["Nexon", "XUV700", "Harrier"]
        }
    }
};

// Application State
let appState = {
    conversationStage: 'initial',
    userBudget: null,
    userCity: null,
    userRequirements: {},
    selectedCar: null,
    isTyping: false,
    hasShownRecommendations: false,
    hasGreeted: false
};

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    setupQuickActions();
});

function setupEventListeners() {
    // Chat functionality
    const sendButton = document.getElementById('sendMessage');
    const chatInput = document.getElementById('chatInput');
    
    if (sendButton) {
        sendButton.addEventListener('click', handleSendMessage);
    }
    
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleSendMessage();
            }
        });
    }
    
    // Calculator functionality
    const citySelector = document.getElementById('citySelector');
    const tenureSelector = document.getElementById('tenureSelector');
    
    if (citySelector) {
        citySelector.addEventListener('change', calculatePricing);
    }
    
    if (tenureSelector) {
        tenureSelector.addEventListener('change', calculatePricing);
    }
    
    // Modal functionality
    const connectAdvisor = document.getElementById('connectAdvisor');
    const leadModal = document.getElementById('leadModal');
    const modalClose = document.getElementById('modalClose');
    const modalOverlay = document.getElementById('modalOverlay');
    const leadForm = document.getElementById('leadForm');
    
    if (connectAdvisor) {
        connectAdvisor.addEventListener('click', showModal);
    }
    
    if (modalClose) {
        modalClose.addEventListener('click', hideModal);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', hideModal);
    }
    
    if (leadForm) {
        leadForm.addEventListener('submit', handleLeadSubmission);
    }
}

function setupQuickActions() {
    const quickActions = document.getElementById('quickActions');
    if (!quickActions) return;
    
    const quickBtns = quickActions.querySelectorAll('.quick-btn');
    quickBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const message = this.dataset.message;
            if (message) {
                document.getElementById('chatInput').value = message;
                handleSendMessage();
            }
        });
    });
}

// Chat Functionality
function handleSendMessage() {
    const chatInput = document.getElementById('chatInput');
    if (!chatInput || appState.isTyping) return;
    
    const message = chatInput.value.trim();
    if (!message) return;
    
    addMessage('user', message);
    chatInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Generate AI response with delay
    setTimeout(() => {
        hideTypingIndicator();
        const aiResponse = generateAIResponse(message);
        addMessage('ai', aiResponse);
    }, 1000 + Math.random() * 1000);
}

function showTypingIndicator() {
    appState.isTyping = true;
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message ai-message';
    typingDiv.id = 'typingIndicator';
    
    typingDiv.innerHTML = `
        <div class="message-avatar">AI</div>
        <div class="message-content">
            <div class="typing-indicator">
                <span>AI is thinking</span>
                <div class="typing-dots">
                    <span></span><span></span><span></span>
                </div>
            </div>
        </div>
    `;
    
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
    appState.isTyping = false;
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function addMessage(sender, content) {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    messageDiv.innerHTML = `
        <div class="message-avatar">${sender === 'ai' ? 'AI' : 'You'}</div>
        <div class="message-content">
            ${typeof content === 'string' ? content.replace(/\n/g, '<br>') : content}
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateAIResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Fixed greeting responses - different from initial message
    if (message === 'hi' || message === 'hello' || message === 'hey') {
        appState.conversationStage = 'greeting';
        appState.hasGreeted = true;
        
        if (message === 'hi') {
            return "Hi there! Great to see you're interested in car subscriptions. I'm here to help you find the perfect vehicle that fits your lifestyle and budget. To get started, could you tell me your monthly budget and which city you're in?";
        } else if (message === 'hello') {
            return "Hello! Welcome to DriveSense India. I'm your personal AI car consultant ready to help you discover your ideal car subscription. What's your monthly budget for a car subscription and which city will you be using it in?";
        } else {
            return "Hey! Nice to meet you! I'm excited to help you find your dream car through our subscription service. To provide the best recommendations, please share your monthly budget and preferred city.";
        }
    }
    
    // Budget and city extraction
    const budgetMatch = message.match(/(\d+(?:,\d+)*(?:\.\d+)?)\s*(?:thousand|k|rupees|rs|₹)?/i);
    const cityMatches = ['bangalore', 'bengaluru', 'mumbai', 'delhi', 'chennai', 'hyderabad', 'pune', 'kolkata', 'ahmedabad'];
    const foundCity = cityMatches.find(city => message.includes(city));
    
    if (budgetMatch) {
        let budgetAmount = parseFloat(budgetMatch[1].replace(/,/g, ''));
        if (budgetAmount < 1000) budgetAmount *= 1000; // Convert if in thousands
        appState.userBudget = budgetAmount;
    }
    
    if (foundCity) {
        const cityMap = {
            'bangalore': 'Bengaluru,Karnataka',
            'bengaluru': 'Bengaluru,Karnataka',
            'mumbai': 'Mumbai,Maharashtra',
            'delhi': 'Delhi,Delhi',
            'chennai': 'Chennai,Tamil Nadu',
            'hyderabad': 'Hyderabad,Telangana',
            'pune': 'Pune,Maharashtra',
            'kolkata': 'Kolkata,West Bengal',
            'ahmedabad': 'Ahmedabad,Gujarat'
        };
        appState.userCity = cityMap[foundCity];
        document.getElementById('citySelector').value = appState.userCity;
    }
    
    // Family size detection
    if (message.includes('family') || message.includes('4') || message.includes('5') || message.includes('6') || message.includes('7')) {
        if (message.includes('4')) appState.userRequirements.familySize = '3-4';
        else if (message.includes('5') || message.includes('6') || message.includes('7')) appState.userRequirements.familySize = '5-7';
        else appState.userRequirements.familySize = '3-4';
    }
    
    // Progress conversation based on what we have
    if (appState.userBudget && appState.userCity && !appState.hasShownRecommendations) {
        appState.conversationStage = 'ready_for_recommendations';
        showCarRecommendations();
        return generateRecommendationResponse();
    } else if (appState.userBudget && !appState.userCity) {
        return `Perfect! ₹${formatPrice(appState.userBudget)}/month is a great budget range. Now, which city will you be using the car in? This helps me calculate accurate pricing including local taxes and registration costs.`;
    } else if (appState.userCity && !appState.userBudget) {
        return `Excellent! I've noted ${appState.userCity.split(',')[0]} as your city. Now, what's your monthly budget for car subscription? This will help me recommend the most suitable cars for you within your budget range.`;
    } else if (!appState.userBudget && !appState.userCity) {
        return "To provide you with the best personalized recommendations, I need to understand your requirements better. Please share your monthly budget and city. For example: 'My budget is ₹20,000 per month in Mumbai' - this helps me suggest the perfect cars for you.";
    }
    
    // Handle follow-up questions after recommendations
    if (appState.hasShownRecommendations) {
        if (message.includes('dzire') || message.includes('suzuki')) {
            selectCarById(1);
            return "Outstanding choice! The Maruti Suzuki Dzire is India's most trusted sedan with a 5-star Bharat NCAP safety rating. It delivers exceptional fuel economy of 25+ km/l and offers CNG variants for even lower running costs. I've selected it for detailed pricing - check below!";
        } else if (message.includes('creta') || message.includes('hyundai')) {
            selectCarById(2);
            return "Fantastic selection! The Hyundai Creta is a feature-packed premium SUV with a stunning panoramic sunroof, ventilated seats, and Level 1 ADAS technology. It's perfect for families who want luxury and safety. I've updated the pricing calculator for you.";
        } else if (message.includes('nexon') || message.includes('tata')) {
            selectCarById(3);
            return "Brilliant pick! The Tata Nexon is India's first 5-star Global NCAP rated compact SUV. Available in petrol, diesel, and electric variants with cutting-edge connected technology. It's built like a tank with premium features. Check the pricing I've calculated!";
        }
    }
    
    // Default contextual responses
    const responses = [
        "I'm here to make car subscription simple for you! To provide personalized recommendations, could you share your monthly budget and preferred city? This helps me suggest the best cars with accurate local pricing.",
        "Let me help you discover your perfect car match! Please tell me your budget range and which city you'll be using the car in - this allows me to show you the most suitable options with precise costs.",
        "I'd love to help you find an amazing car subscription deal! Share your monthly budget and location, and I'll recommend the best vehicles that fit your needs and calculate exact pricing for your area."
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

function generateRecommendationResponse() {
    const budget = appState.userBudget;
    let recommendations = [];
    
    if (budget <= 15000) {
        recommendations = appData.cars.filter(car => car.model.includes('Swift') || car.model.includes('Dzire'));
    } else if (budget <= 25000) {
        recommendations = appData.cars.filter(car => 
            car.model.includes('Dzire') || car.model.includes('Nexon') || car.model.includes('Swift')
        );
    } else if (budget <= 35000) {
        recommendations = appData.cars.filter(car => 
            car.model.includes('Creta') || car.model.includes('City') || car.model.includes('Nexon')
        );
    } else {
        recommendations = appData.cars.filter(car => 
            car.model.includes('XUV700') || car.model.includes('Harrier') || car.model.includes('Creta')
        );
    }
    
    appState.hasShownRecommendations = true;
    
    let response = `Fantastic! Based on your ₹${formatPrice(budget)}/month budget in ${appState.userCity.split(',')[0]}, I've selected the perfect cars for you:\n\n`;
    
    recommendations.slice(0, 3).forEach((car, index) => {
        const reasons = [];
        if (car.features.includes('5-star Safety')) reasons.push('5-star safety rated');
        if (parseFloat(car.mileage) > 20) reasons.push('excellent fuel efficiency');
        if (car.features.includes('Sunroof')) reasons.push('premium luxury features');
        if (car.seating >= 7) reasons.push('spacious family seating');
        
        response += `${index + 1}. **${car.model}** (${car.subscription})\n`;
        response += `   ✨ Why it's perfect: ${reasons.slice(0, 2).join(' + ')}\n`;
        response += `   🚗 Key features: ${car.features.slice(0, 2).join(', ')}\n\n`;
    });
    
    response += "I've displayed these personalized recommendations below with actual car photos! Click any car to see detailed pricing and subscription options. Which one catches your eye?";
    
    return response;
}

function showCarRecommendations() {
    const carRecommendations = document.getElementById('carRecommendations');
    const pricingCalculator = document.getElementById('pricingCalculator');
    
    if (carRecommendations) {
        carRecommendations.classList.remove('hidden');
        
        // Filter and show recommended cars based on budget
        let recommendedCars = [];
        const budget = appState.userBudget;
        
        if (budget <= 15000) {
            recommendedCars = appData.cars.filter(car => 
                car.model.includes('Swift') || car.model.includes('Dzire')
            );
        } else if (budget <= 25000) {
            recommendedCars = appData.cars.filter(car => 
                car.model.includes('Dzire') || car.model.includes('Nexon') || car.model.includes('Swift')
            );
        } else if (budget <= 35000) {
            recommendedCars = appData.cars.filter(car => 
                car.model.includes('Creta') || car.model.includes('City') || car.model.includes('Nexon')
            );
        } else {
            recommendedCars = appData.cars.filter(car => 
                car.model.includes('XUV700') || car.model.includes('Harrier') || car.model.includes('Creta')
            );
        }
        
        renderCars(recommendedCars);
        
        // Scroll to recommendations
        setTimeout(() => {
            carRecommendations.scrollIntoView({ behavior: 'smooth' });
        }, 500);
    }
    
    if (pricingCalculator) {
        pricingCalculator.classList.remove('hidden');
    }
}

function renderCars(cars) {
    const carGrid = document.getElementById('carGrid');
    if (!carGrid) return;
    
    carGrid.innerHTML = '';
    
    cars.forEach(car => {
        const carCard = createCarCard(car);
        carGrid.appendChild(carCard);
    });
}

function createCarCard(car) {
    const card = document.createElement('div');
    card.className = 'car-card';
    card.dataset.carId = car.id;
    
    // Create image element with error handling
    const imageHtml = `
        <img 
            src="${car.imageUrl}" 
            alt="${car.model}" 
            class="car-image" 
            loading="lazy"
            onerror="this.onerror=null; this.style.display='none'; this.nextElementSibling.style.display='flex';"
        >
        <div style="display: none; align-items: center; justify-content: center; height: 100%; background: var(--color-bg-1); color: var(--color-text-secondary); font-size: var(--font-size-sm);">
            🚗 ${car.model}
        </div>
    `;
    
    card.innerHTML = `
        <div class="car-image-container">
            ${imageHtml}
        </div>
        
        <div class="car-info">
            <div class="car-header">
                <h4 class="car-title">${car.model}</h4>
                <div class="car-price">${car.price}</div>
            </div>
            
            <div class="car-specs">
                <div class="car-spec"><strong>Type:</strong> ${car.bodyType}</div>
                <div class="car-spec"><strong>Mileage:</strong> ${car.mileage}</div>
                <div class="car-spec"><strong>Seating:</strong> ${car.seating} people</div>
                <div class="car-spec"><strong>Monthly:</strong> ${car.subscription}</div>
            </div>
            
            <div class="car-features">
                ${car.features.map(feature => `<span class="feature-badge">${feature}</span>`).join('')}
            </div>
            
            <div class="car-actions">
                <button class="btn btn--outline" onclick="selectCar(${car.id})">Select & Price</button>
                <button class="btn btn--primary" onclick="selectCarAndQuote(${car.id})">Get Quote</button>
            </div>
        </div>
    `;
    
    return card;
}

// Global functions for car selection
window.selectCar = function(carId) {
    selectCarById(carId);
    addMessage('ai', `Perfect choice! I've selected the ${appState.selectedCar.model} for you. You can see the complete pricing breakdown in the calculator below, including all taxes and fees for ${appState.userCity ? appState.userCity.split(',')[0] : 'your city'}.`);
    
    setTimeout(() => {
        const pricingCalculator = document.getElementById('pricingCalculator');
        if (pricingCalculator) {
            pricingCalculator.scrollIntoView({ behavior: 'smooth' });
        }
    }, 1000);
};

window.selectCarAndQuote = function(carId) {
    selectCarById(carId);
    addMessage('ai', `Excellent decision! I've prepared a comprehensive quote for the ${appState.selectedCar.model}. The detailed pricing breakdown below includes everything - insurance, maintenance, and registration fees for ${appState.userCity ? appState.userCity.split(',')[0] : 'your city'}. Ready for a test drive?`);
    
    setTimeout(() => {
        const pricingCalculator = document.getElementById('pricingCalculator');
        if (pricingCalculator) {
            pricingCalculator.scrollIntoView({ behavior: 'smooth' });
        }
    }, 1000);
};

function selectCarById(carId) {
    // Remove previous selections
    document.querySelectorAll('.car-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selection to current card
    const selectedCard = document.querySelector(`[data-car-id="${carId}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
    
    // Update app state
    appState.selectedCar = appData.cars.find(car => car.id === carId);
    
    // Update displays
    updateSelectedCarDisplay();
    calculatePricing();
}

function updateSelectedCarDisplay() {
    const selectedCarInfo = document.getElementById('selectedCarInfo');
    if (!appState.selectedCar || !selectedCarInfo) return;
    
    const car = appState.selectedCar;
    selectedCarInfo.innerHTML = `
        <div style="display: flex; align-items: center; gap: var(--space-16);">
            <img 
                src="${car.imageUrl}" 
                alt="${car.model}" 
                style="width: 80px; height: 60px; object-fit: cover; border-radius: var(--radius-sm);"
                onerror="this.onerror=null; this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA4MCA2MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjgwIiBoZWlnaHQ9IjYwIiBmaWxsPSIjZjVmNWY1Ii8+CjxwYXRoIGQ9Ik0yNCAzMEg1NkM1Ni44ODQgMzAgNTcuNSAzMC42MTYgNTcuNSAzMS41VjM2LjVDNTcuNSAzNy4zODQgNTYuODg0IDM4IDU2IDM4SDI0QzIzLjExNiAzOCAyMi41IDM3LjM4NCAyMi41IDM2LjVWMzEuNUMyMi41IDMwLjYxNiAyMy4xMTYgMzAgMjQgMzBaIiBzdHJva2U9IiM5Y2EzYWYiIHN0cm9rZS13aWR0aD0iMS41IiBmaWxsPSJub25lIi8+CjxjaXJjbGUgY3g9IjI4IiBjeT0iNDAiIHI9IjMiIGZpbGw9IiM5Y2EzYWYiLz4KPGNpcmNsZSBjeD0iNTIiIGN5PSI0MCIgcj0iMyIgZmlsbD0iIzljYTNhZiIvPgo8L3N2Zz4=';"
            >
            <div>
                <h4 style="margin: 0; color: var(--color-text);">${car.model}</h4>
                <p style="margin: var(--space-4) 0 0 0; color: var(--color-text-secondary); font-size: var(--font-size-sm);">${car.description}</p>
            </div>
        </div>
    `;
}

function calculatePricing() {
    const pricingBreakdown = document.getElementById('pricingBreakdown');
    const citySelector = document.getElementById('citySelector');
    const tenureSelector = document.getElementById('tenureSelector');
    
    if (!appState.selectedCar || !pricingBreakdown) return;
    
    const car = appState.selectedCar;
    const selectedCity = citySelector.value || appState.userCity || '';
    const tenure = parseInt(tenureSelector.value) || 24;
    
    // Extract price range and calculate base monthly
    const priceRange = car.subscription.match(/₹([\d,]+)-([\d,]+)/);
    const minPrice = priceRange ? parseInt(priceRange[1].replace(/,/g, '')) : 15000;
    const maxPrice = priceRange ? parseInt(priceRange[2].replace(/,/g, '')) : 25000;
    const baseMonthly = Math.round((minPrice + maxPrice) / 2);
    
    // Tenure adjustments
    const tenureMultiplier = {12: 1.15, 24: 1.0, 36: 0.92, 48: 0.88};
    const monthlyFee = Math.round(baseMonthly * (tenureMultiplier[tenure] || 1.0));
    
    const securityDeposit = monthlyFee * 2;
    const totalCost = monthlyFee * tenure;
    const cityName = selectedCity ? selectedCity.split(',')[0] : 'your city';
    
    pricingBreakdown.innerHTML = `
        <h4 style="margin: 0 0 var(--space-16) 0; color: var(--color-text); text-align: center;">${car.model} - Subscription Pricing</h4>
        
        <div class="pricing-item">
            <span class="pricing-label">Monthly Subscription</span>
            <span class="pricing-value">₹${formatPrice(monthlyFee)}</span>
        </div>
        
        <div class="pricing-item">
            <span class="pricing-label">Security Deposit (Refundable)</span>
            <span class="pricing-value">₹${formatPrice(securityDeposit)}</span>
        </div>
        
        <div class="pricing-item">
            <span class="pricing-label">Subscription Duration</span>
            <span class="pricing-value">${tenure} months</span>
        </div>
        
        <div class="pricing-item">
            <span class="pricing-label">Registration City</span>
            <span class="pricing-value">${cityName}</span>
        </div>
        
        <div class="pricing-item">
            <span class="pricing-label"><strong>Total Cost (${tenure} months)</strong></span>
            <span class="pricing-value"><strong>₹${formatPrice(totalCost)}</strong></span>
        </div>
        
        <div style="margin-top: var(--space-16); padding: var(--space-16); background: var(--color-bg-3); border-radius: var(--radius-base); border: 1px solid var(--color-success);">
            <h5 style="margin: 0 0 var(--space-8) 0; color: var(--color-success);">✅ What's Included:</h5>
            <ul style="margin: 0; padding-left: var(--space-20); color: var(--color-text); font-size: var(--font-size-sm);">
                <li>Comprehensive Insurance Coverage</li>
                <li>Regular Maintenance & Servicing</li>
                <li>24x7 Roadside Assistance</li>
                <li>Road Tax & Registration</li>
                <li>Zero Down Payment Required</li>
            </ul>
        </div>
        
        <div style="margin-top: var(--space-12); text-align: center;">
            <button class="btn btn--primary" onclick="document.getElementById('connectAdvisor').click()">
                Connect with Advisor for Test Drive
            </button>
        </div>
        
        <p style="margin-top: var(--space-12); font-size: var(--font-size-xs); color: var(--color-text-secondary); text-align: center;">
            *Pricing subject to credit approval. Actual costs may vary based on location and current offers.
        </p>
    `;
}

// Modal Functions
function showModal() {
    const leadModal = document.getElementById('leadModal');
    if (leadModal) {
        leadModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

function hideModal() {
    const leadModal = document.getElementById('leadModal');
    if (leadModal) {
        leadModal.classList.add('hidden');
        document.body.style.overflow = '';
    }
}

function handleLeadSubmission(e) {
    e.preventDefault();
    
    const submitBtn = e.target.querySelector('button[type="submit"]');
    if (submitBtn) {
        submitBtn.innerHTML = '<div class="loading"></div> Processing...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            const leadModal = document.getElementById('leadModal');
            const modalContent = leadModal?.querySelector('.modal-content');
            if (modalContent) {
                modalContent.innerHTML = `
                    <div class="success-message">
                        <h4>Thank You!</h4>
                        <p>Your request has been successfully submitted. Our automotive consultant will contact you within 2 hours.</p>
                        <p><strong>Reference ID:</strong> DS${Date.now().toString().slice(-6)}</p>
                        ${appState.selectedCar ? `<p><strong>Selected Car:</strong> ${appState.selectedCar.model}</p>` : ''}
                        <button class="btn btn--primary" onclick="hideModal()" style="margin-top: var(--space-16);">Close</button>
                    </div>
                `;
            }
            
            setTimeout(() => {
                hideModal();
                addMessage('ai', `Perfect! I've submitted your consultation request (Reference: DS${Date.now().toString().slice(-6)}). Our team will contact you shortly to arrange a test drive and finalize your subscription. Is there anything else I can help you with today?`);
            }, 3000);
        }, 2000);
    }
}

// Utility Functions
function formatPrice(amount) {
    if (amount >= 100000) {
        return `${(amount / 100000).toFixed(1)}L`;
    } else {
        return amount.toLocaleString('en-IN');
    }
}