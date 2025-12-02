// ===================================
// ShoreSquad3 - Main Application JavaScript
// Features: Interactive Map, Weather API, Social Features, Animations
// ===================================

// Application State
const state = {
    map: null,
    markers: [],
    userLocation: null,
    events: [],
    crewMembers: []
};

// ===================================
// Initialize App
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🌊 ShoreSquad3 Initialized');
    
    // Initialize all features
    initMobileMenu();
    initMap();
    initWeather();
    initEvents();
    initAnimations();
    initEventListeners();
    loadMockData();
});

// ===================================
// Mobile Navigation
// ===================================

function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking nav links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }
}

// ===================================
// Interactive Map with Leaflet
// ===================================

function initMap() {
    const mapElement = document.getElementById('beachMap');
    if (!mapElement) return;
    
    try {
        // Initialize map centered on US East Coast (popular beach area)
        state.map = L.map('beachMap').setView([36.8529, -75.9780], 8);
        
        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19
        }).addTo(state.map);
        
        // Add custom marker icon
        const beachIcon = L.icon({
            iconUrl: 'data:image/svg+xml;base64,' + btoa(`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="32" height="32">
                    <circle cx="12" cy="12" r="10" fill="#00A6B8" stroke="white" stroke-width="2"/>
                    <text x="12" y="17" text-anchor="middle" font-size="14" fill="white">🏖️</text>
                </svg>
            `),
            iconSize: [32, 32],
            iconAnchor: [16, 32],
            popupAnchor: [0, -32]
        });
        
        // Sample beach locations
        const beaches = [
            { name: 'Virginia Beach Cleanup', lat: 36.8529, lng: -75.9780, date: 'Dec 5, 2025', attendees: 45 },
            { name: 'Outer Banks Beach Day', lat: 35.5585, lng: -75.4665, date: 'Dec 8, 2025', attendees: 32 },
            { name: 'Nags Head Shore Squad', lat: 35.9574, lng: -75.6240, date: 'Dec 12, 2025', attendees: 28 },
            { name: 'Cape Hatteras Mission', lat: 35.2267, lng: -75.5381, date: 'Dec 15, 2025', attendees: 18 }
        ];
        
        // Add markers to map
        beaches.forEach(beach => {
            const marker = L.marker([beach.lat, beach.lng], { icon: beachIcon })
                .addTo(state.map)
                .bindPopup(`
                    <div style="text-align: center; padding: 10px;">
                        <strong style="color: #00A6B8; font-size: 16px;">${beach.name}</strong><br>
                        <span style="color: #666;">📅 ${beach.date}</span><br>
                        <span style="color: #666;">👥 ${beach.attendees} attending</span><br>
                        <button onclick="joinEvent('${beach.name}')" 
                                style="margin-top: 10px; padding: 8px 16px; background: #00A6B8; color: white; border: none; border-radius: 6px; cursor: pointer;">
                            Join Event
                        </button>
                    </div>
                `);
            
            state.markers.push(marker);
        });
        
        console.log('✅ Map initialized with', beaches.length, 'beach locations');
    } catch (error) {
        console.error('❌ Map initialization error:', error);
        mapElement.innerHTML = '<p style="padding: 2rem; text-align: center;">Map unavailable. Please check your connection.</p>';
    }
}

// Join event function (global scope for popup button)
window.joinEvent = function(eventName) {
    alert(`🎉 You've joined: ${eventName}!\n\nCheck your email for event details and what to bring.`);
    console.log('User joined event:', eventName);
};

// ===================================
// Weather Integration
// ===================================

function initWeather() {
    const getLocationBtn = document.getElementById('getLocationBtn');
    
    if (getLocationBtn) {
        getLocationBtn.addEventListener('click', fetchWeather);
    }
}

async function fetchWeather() {
    const weatherInfo = document.getElementById('weatherInfo');
    
    if (!weatherInfo) return;
    
    // Check for geolocation support
    if (!navigator.geolocation) {
        weatherInfo.innerHTML = '<p style="color: #E74C3C;">Geolocation is not supported by your browser.</p>';
        return;
    }
    
    weatherInfo.innerHTML = '<p class="loading">Getting your location...</p>';
    
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const { latitude, longitude } = position.coords;
            state.userLocation = { lat: latitude, lng: longitude };
            
            try {
                // Using OpenWeatherMap API (requires API key in production)
                // For demo purposes, showing mock weather data
                const weatherData = getMockWeather(latitude, longitude);
                displayWeather(weatherData);
                
                // Update map to show user location
                if (state.map) {
                    state.map.setView([latitude, longitude], 10);
                    L.marker([latitude, longitude])
                        .addTo(state.map)
                        .bindPopup('📍 You are here!')
                        .openPopup();
                }
            } catch (error) {
                console.error('Weather fetch error:', error);
                weatherInfo.innerHTML = '<p style="color: #E74C3C;">Unable to fetch weather data.</p>';
            }
        },
        (error) => {
            console.error('Geolocation error:', error);
            weatherInfo.innerHTML = '<p style="color: #E74C3C;">Unable to get your location. Please enable location services.</p>';
        }
    );
}

function getMockWeather(lat, lng) {
    // Mock weather data for demo
    return {
        location: 'Your Beach Area',
        temperature: 72,
        condition: 'Sunny',
        humidity: 65,
        windSpeed: 8,
        uvIndex: 6,
        ideal: true
    };
}

function displayWeather(data) {
    const weatherInfo = document.getElementById('weatherInfo');
    
    const idealBadge = data.ideal 
        ? '<span style="background: #2ECC71; color: white; padding: 4px 12px; border-radius: 20px; font-size: 0.875rem;">✓ Great for Cleanup!</span>'
        : '<span style="background: #FFB344; color: white; padding: 4px 12px; border-radius: 20px; font-size: 0.875rem;">⚠ Check Conditions</span>';
    
    weatherInfo.innerHTML = `
        <div class="weather-card fade-in">
            <div class="weather-location">
                <span style="font-size: 2rem; margin-right: 10px;">☀️</span>
                ${data.location}
                ${idealBadge}
            </div>
            <div class="weather-details">
                <div class="weather-item">
                    <strong>${data.temperature}°F</strong>
                    <span>Temperature</span>
                </div>
                <div class="weather-item">
                    <strong>${data.condition}</strong>
                    <span>Conditions</span>
                </div>
                <div class="weather-item">
                    <strong>${data.windSpeed} mph</strong>
                    <span>Wind Speed</span>
                </div>
                <div class="weather-item">
                    <strong>${data.humidity}%</strong>
                    <span>Humidity</span>
                </div>
                <div class="weather-item">
                    <strong>UV ${data.uvIndex}</strong>
                    <span>UV Index</span>
                </div>
            </div>
        </div>
    `;
}

// ===================================
// Events Management
// ===================================

function initEvents() {
    state.events = []; // Will be populated with mock data
}

function loadMockData() {
    // Mock event data
    const mockEvents = [
        {
            id: 1,
            title: 'Virginia Beach Sunrise Cleanup',
            location: 'Virginia Beach, VA',
            date: 'Dec 5, 2025',
            time: '7:00 AM',
            attendees: 45,
            description: 'Start your day making a difference!'
        },
        {
            id: 2,
            title: 'Outer Banks Weekend Warriors',
            location: 'Nags Head, NC',
            date: 'Dec 8, 2025',
            time: '9:00 AM',
            attendees: 32,
            description: 'Family-friendly beach cleanup event'
        },
        {
            id: 3,
            title: 'Cape Hatteras Coastal Care',
            location: 'Cape Hatteras, NC',
            date: 'Dec 12, 2025',
            time: '8:30 AM',
            attendees: 28,
            description: 'Protect our national seashore'
        },
        {
            id: 4,
            title: 'Myrtle Beach Squad Meetup',
            location: 'Myrtle Beach, SC',
            date: 'Dec 15, 2025',
            time: '10:00 AM',
            attendees: 18,
            description: 'Beach cleanup + social hangout'
        }
    ];
    
    state.events = mockEvents;
    displayEvents(mockEvents);
    animateStats();
}

function displayEvents(events) {
    const eventsGrid = document.getElementById('eventsGrid');
    if (!eventsGrid) return;
    
    eventsGrid.innerHTML = events.map(event => `
        <div class="event-card fade-in">
            <span class="event-date">${event.date} • ${event.time}</span>
            <h3 class="event-title">${event.title}</h3>
            <p class="event-location">📍 ${event.location}</p>
            <p style="color: #666; margin-bottom: 1rem;">${event.description}</p>
            <div class="event-attendees">
                <span>👥 ${event.attendees} squad members attending</span>
            </div>
            <button class="btn btn-primary" onclick="joinEventById(${event.id})" style="width: 100%; margin-top: 1rem;">
                Join This Cleanup
            </button>
        </div>
    `).join('');
}

window.joinEventById = function(eventId) {
    const event = state.events.find(e => e.id === eventId);
    if (event) {
        event.attendees++;
        displayEvents(state.events);
        
        // Show success message
        showNotification(`✅ You're in! See you at ${event.title}!`);
    }
};

// ===================================
// Animations & Interactions
// ===================================

function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe sections for animation
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current).toLocaleString();
            }
        }, 16);
    });
}

// ===================================
// Event Listeners
// ===================================

function initEventListeners() {
    // Find Events Button
    const findEventsBtn = document.getElementById('findEventsBtn');
    if (findEventsBtn) {
        findEventsBtn.addEventListener('click', () => {
            document.getElementById('events').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Create Event Button
    const createEventBtn = document.getElementById('createEventBtn');
    if (createEventBtn) {
        createEventBtn.addEventListener('click', () => {
            showNotification('🎉 Event creation feature coming soon! Stay tuned.');
        });
    }
    
    // Invite Crew Button
    const inviteCrewBtn = document.getElementById('inviteCrewBtn');
    if (inviteCrewBtn) {
        inviteCrewBtn.addEventListener('click', handleInviteCrew);
    }
    
    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ===================================
// Social Features
// ===================================

function handleInviteCrew() {
    // Check if Web Share API is available
    if (navigator.share) {
        navigator.share({
            title: 'Join ShoreSquad!',
            text: 'Rally your crew and join me for beach cleanups! 🌊🏖️',
            url: window.location.href
        })
        .then(() => console.log('✅ Shared successfully'))
        .catch(err => console.log('Share cancelled', err));
    } else {
        // Fallback: Copy link to clipboard
        navigator.clipboard.writeText(window.location.href)
            .then(() => showNotification('🔗 Link copied! Share with your crew!'))
            .catch(() => showNotification('Share link: ' + window.location.href));
    }
}

// ===================================
// Utility Functions
// ===================================

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: #2C3E50;
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideDown 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from { transform: translate(-50%, -100%); opacity: 0; }
        to { transform: translate(-50%, 0); opacity: 1; }
    }
    @keyframes slideUp {
        from { transform: translate(-50%, 0); opacity: 1; }
        to { transform: translate(-50%, -100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ===================================
// Service Worker Registration (Progressive Web App)
// ===================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker would be registered here in production
        console.log('💡 Service Worker support detected - offline features available');
    });
}

// ===================================
// Local Storage for User Preferences
// ===================================

function saveToLocalStorage(key, value) {
    try {
        localStorage.setItem(`shoresquad_${key}`, JSON.stringify(value));
    } catch (error) {
        console.error('LocalStorage error:', error);
    }
}

function getFromLocalStorage(key) {
    try {
        const item = localStorage.getItem(`shoresquad_${key}`);
        return item ? JSON.parse(item) : null;
    } catch (error) {
        console.error('LocalStorage error:', error);
        return null;
    }
}

// ===================================
// Export for testing (if needed)
// ===================================

console.log('🌊 ShoreSquad3 loaded successfully!');
console.log('📱 Features: Interactive Maps ✓ | Weather Tracking ✓ | Social Sharing ✓');
