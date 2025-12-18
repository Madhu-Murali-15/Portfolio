# Portfolio Website - React

A modern, responsive portfolio website built with React, featuring a dark theme with yellow accents.

## Features

- 🎨 Modern dark theme with yellow accents
- 📱 Fully responsive design
- ⚡ Built with React and Vite
- 🎯 Smooth scrolling navigation
- 📋 Sections: Home, About, Education, Skills, Certifications, Projects, Contact

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Customization

Edit `src/data/portfolioData.js` to customize your portfolio:

1. **Personal Information**: Update `name` with your name
2. **About Section**: Modify `about.text1` and `about.text2`
3. **Education**: Update the `education` array with your qualifications
4. **Skills**: Customize the `skills` array with your technologies
5. **Certifications**: Add your certificates to the `certifications` array
6. **Projects**: Update the `projects` array with your work
7. **Contact**: Update phone, email, LinkedIn, and GitHub in the `contact` object

## Project Structure

```
portfolio-react/
├── src/
│   ├── components/      # React components
│   │   ├── Navbar.jsx
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Resume.jsx
│   │   ├── Certifications.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js  # Your portfolio data
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── styles.css       # Global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Technologies Used

- React 18
- Vite
- CSS3
- Google Fonts (Poppins)

## License

MIT

