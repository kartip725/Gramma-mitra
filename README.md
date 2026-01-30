# 🏘️ Gramma-Mitra - Village Problem Solver AI Chatbot

A modern AI-powered chatbot designed to help villagers with common problems and issues. Built with HTML, CSS, and JavaScript, Gramma-Mitra provides accessible solutions for rural communities.

## 🌟 Features

### Problem Categories
- **🌾 Agriculture** - Crop yield, soil health, pest control, irrigation, fertilizers
- **🏥 Health & Sanitation** - Common diseases, hygiene, vaccination, water safety
- **📚 Education** - School enrollment, scholarships, skill training, learning resources
- **💧 Water & Resources** - Rainwater harvesting, water conservation, well maintenance
- **🏗️ Infrastructure** - Road repairs, electricity, housing, street lights
- **💼 Employment** - Job opportunities, MGNREGA, skill development, SHGs
- **📋 Government Schemes** - PM Kisan, Ayushman Bharat, PMJDY, pensions
- **💬 Other Issues** - General queries and guidance

### Key Capabilities
✅ Natural language understanding with keyword detection
✅ Category-based problem solving
✅ Smart response generation based on context
✅ Chat history preservation
✅ Responsive mobile-friendly design
✅ Easy-to-use interface for non-technical users
✅ Government scheme information
✅ Local resource guidance

## 📁 Project Structure

```
Gramma-mitra/
├── index.html          # Main HTML file with UI structure
├── styles.css          # Styling and responsive design
├── script.js           # Chatbot logic and AI responses
└── README.md           # This file
```

## 🚀 How to Use

### 1. Open the Application
- Simply open `index.html` in any modern web browser
- No installation or dependencies required

### 2. Select a Problem Category
- Click on any category button on the left sidebar (🌾 Agriculture, 🏥 Health, etc.)
- Or type your question directly

### 3. Ask Your Question
- Type your specific problem or question in the input field
- Press Enter or click the Send button
- The AI will provide relevant solutions and guidance

### 4. Get Solutions
- Receive AI-powered responses tailored to your problem
- Solutions include practical tips and government scheme information
- Ask follow-up questions for more details

### Example Queries
```
"How can I increase my crop yield?"
"What are the symptoms of common village diseases?"
"How do I get a scholarship for my child?"
"How to install a rainwater harvesting system?"
"MGNREGA job details"
"PM Kisan scheme eligibility"
```

## 🎯 Categories & Solutions

### Agriculture (🌾)
- Crop selection and rotation
- Soil testing and fertilization
- Pest and disease management
- Irrigation techniques
- Seasonal farming guidance
- Yield improvement tips

### Health & Sanitation (🏥)
- Common disease prevention
- Personal hygiene practices
- Water purification methods
- Vaccination programs
- Sanitation facility usage
- Basic first aid guidance

### Education (📚)
- School enrollment process
- Scholarship opportunities
- Skill training programs
- Learning resources
- Mid-day meal schemes
- Vocational courses

### Water & Resources (💧)
- Rainwater harvesting systems
- Well maintenance
- Water conservation
- Drought management
- Pipeline installation
- Water committee formation

### Infrastructure (🏗️)
- Road maintenance complaints
- Electricity connections
- Housing schemes
- Street light installation
- Construction guidance
- Government portals for reporting

### Employment (💼)
- MGNREGA opportunities
- Skill development programs
- Self-help groups (SHGs)
- Micro-credit access
- Job search assistance
- Entrepreneurship guidance

### Government Schemes (📋)
- PM Kisan Samman
- Pradhan Mantri Awas Yojana (PMAY)
- Ayushman Bharat
- PMJDY (Jan Dhan Yojana)
- Social security pensions
- Direct benefit transfers

## 🛠️ Technical Details

### Technologies Used
- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with gradients, animations, flexbox
- **Vanilla JavaScript** - No external dependencies required
- **Responsive Design** - Works on desktop, tablet, and mobile devices

### Browser Compatibility
- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Opera (Latest)

### Performance Features
- Lightweight and fast loading
- No server-side processing required
- Instant responses
- Smooth animations and transitions
- Optimized for low-bandwidth environments

## 📱 Responsive Design

The chatbot is fully responsive and works seamlessly on:
- 📱 Mobile phones (< 480px)
- 📱 Tablets (480px - 768px)
- 💻 Desktops (> 768px)

## 🔧 Customization

### Adding New Categories
Edit `script.js` and add to `knowledgeBase`:

```javascript
newCategory: {
    keywords: ['keyword1', 'keyword2', ...],
    responses: [
        'Response 1',
        'Response 2',
        ...
    ]
}
```

### Changing Colors
Modify CSS variables in `styles.css`:

```css
:root {
    --primary-color: #2ecc71;
    --secondary-color: #3498db;
    --accent-color: #e74c3c;
    /* ... */
}
```

### Adding AI API Integration
To integrate with OpenAI or other AI services:

```javascript
async function getAIResponse(message) {
    const response = await fetch('API_ENDPOINT', {
        method: 'POST',
        headers: { 'Authorization': 'Bearer API_KEY' },
        body: JSON.stringify({ prompt: message })
    });
    return response.json();
}
```

## 🎓 Use Cases

1. **Farmers** - Get farming advice without visiting offices
2. **Students** - Find scholarship and education information
3. **Workers** - Learn about employment schemes
4. **Families** - Access health and sanitation guidance
5. **Communities** - Infrastructure and resource management tips
6. **Elderly** - Simple interface for pension and benefit information

## 📋 Features Roadmap

- [ ] Multi-language support (Hindi, Regional languages)
- [ ] Voice input and output
- [ ] Integration with official government APIs
- [ ] User registration and personalized recommendations
- [ ] Document upload for scheme eligibility verification
- [ ] Offline mode with cached responses
- [ ] Video tutorial integration
- [ ] Real-time government notification updates
- [ ] Mobile app version
- [ ] WhatsApp integration

## ⚠️ Important Notes

1. **Medical Emergencies** - For critical health emergencies, immediately contact local authorities or call emergency services
2. **Legal Advice** - This tool provides general guidance, not legal advice
3. **Verification** - Always verify important information with local authorities
4. **Local Context** - Solutions may vary based on local conditions and government policies

## 🤝 Support & Contribution

For issues, suggestions, or contributions:
1. Test the application thoroughly
2. Document any bugs with screenshots
3. Suggest new features with use cases
4. Share feedback for improvement

## 📄 License

This project is open-source and free to use for educational and community purposes.

## 👨‍💼 Author Information

**Gramma-Mitra** - Making village problem-solving accessible through AI

---

## Quick Start Guide

1. **Download** - Get the three files: `index.html`, `styles.css`, `script.js`
2. **Place** - Put all files in the same folder
3. **Open** - Double-click `index.html` or open in any browser
4. **Use** - Start chatting and get solutions!

## 🌐 Deployment

To deploy on a web server:
1. Upload all files to your web hosting server
2. Access via: `yourdomain.com/gramma-mitra/index.html`
3. Share the link with villagers
4. No backend setup required!

## 📞 Contact & Support

For technical support or feature requests:
- Document the issue with details
- Include browser and device information
- Provide steps to reproduce

---

**Thank you for using Gramma-Mitra - Empowering Rural Communities! 🙏**

_Last Updated: January 30, 2026_