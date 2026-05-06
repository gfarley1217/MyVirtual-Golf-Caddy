# MyVirtual Golf Caddy ⛳

MyVirtual Golf Caddy is a full-stack golf companion application built with Vue 3 and Firebase. The application allows golfers to track scores, calculate handicap information, store club distances, and save personalized course notes.

This project was created to combine my interest in golf with modern web development technologies while practicing full-stack application design, authentication, cloud data storage, and component-based frontend architecture.

---

## Live Demo

🔗 https://vue-app-sfc.web.app

---

## Features

### Score Tracking
- Record golf rounds and scorecards
- Store course information, ratings, and slope values
- Support for both 9-hole and 18-hole rounds

### Handicap Calculation
- Calculates handicap information using recorded rounds
- Filters and processes qualifying scores
- Dynamically updates based on saved score history

### Club Distance Tracking
- Save and manage golf club distances
- Edit and delete distance entries
- Personalized data storage per user

### Course Notes
- Store notes and tips for specific golf courses
- Save strategy reminders and observations
- Fully editable and persistent

### Authentication
- User registration and login functionality
- Firebase Authentication integration
- User-specific data persistence

### Cloud Database Integration
- Data stored using Google Firebase Firestore
- Persistent cloud-based storage
- Real-time user data management

---

## Technologies Used

### Frontend
- Vue 3
- Vite
- JavaScript
- SCSS

### Backend / Cloud Services
- Firebase Hosting
- Firebase Firestore
- Firebase Authentication

---

## Project Structure

The application uses a component-based architecture with reusable Vue components for:
- Scorecards
- Club distances
- Course notes
- Login/Register modals
- Edit/Delete modals
- Handicap calculations

---

## Screenshots

### Distances Page
![Dashboard](screenshots/distances.png)

### Course Notes Page
![Scorecard](screenshots/coursenotes.png)

### Scorecard Page
![Distances](screenshots/scorecard.png)

### Scorecard Page Continued
![Course Notes](screenshots/scorecard2.png)

---

## Running the Project Locally

### Clone Repository

```bash
git clone https://github.com/gfarley1217/vue-app-sfc.git
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

---

## Future Improvements

- Advanced handicap analytics
- Shot tracking
- Statistics dashboard
- Mobile responsiveness improvements
- Golf course database integration
- GPS/course mapping functionality

---

## What I Learned

This project helped strengthen my experience with:
- Component-based frontend development
- Firebase integration
- Authentication workflows
- CRUD operations
- Cloud-hosted applications
- State and data management
- User-focused UI design

---

## Author

Grant Farley

GitHub: https://github.com/gfarley1217