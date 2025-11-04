# Quiz Application

A full-stack quiz application with admin and user roles, featuring proctoring capabilities and timer functionality.

## Tech Stack

- **Frontend**: React, Bootstrap, React Router, Axios
- **Backend**: Spring Boot 3.5.7, Java 21, H2 Database, Spring Security, JPA
- **Containerization**: Docker, Docker Compose

## Features

### Admin Features
- Login with default credentials (admin/admin)
- View all questions
- Add, edit, and delete questions
- Set quiz timer duration (default: 5 minutes)
- View proctoring events (tab switches with screenshots)

### User Features
- Sign up and login
- View quiz instructions
- Start quiz and answer questions
- Navigate between questions
- Timer countdown with auto-submit
- View past quiz scores
- View quiz results with correct/wrong indicators

## Quick Start

### Prerequisites
- Java 21
- Node.js 18+
- Docker and Docker Compose (optional)

### Local Development

#### Backend
```bash
cd quizapp
./gradlew bootRun
```
Backend will run on http://localhost:8080

#### Frontend
```bash
cd quizfrontend
npm install
npm start
```
Frontend will run on http://localhost:3000

### Docker Deployment

```bash
# Build and start all services
docker-compose up --build

# Or run in detached mode
docker-compose up -d --build
```

Backend: http://localhost:8080
Frontend: http://localhost:3000

## Default Credentials

- **Admin**: username: `admin`, password: `admin`
- Users can sign up through the signup page

## API Endpoints

- `POST /api/auth/login` - User/Admin login
- `POST /api/auth/signup` - User signup
- `GET /api/questions` - Get all questions (admin)
- `POST /api/questions` - Create question (admin)
- `PUT /api/questions/{id}` - Update question (admin)
- `DELETE /api/questions/{id}` - Delete question (admin)
- `POST /api/quiz/startquiz` - Start quiz (user)
- `POST /api/quiz/submitquiz` - Submit quiz (user)
- `GET /api/quiz/viewScores` - View past scores (user)
- `POST /api/admin/setTimer` - Set timer duration (admin)
- `GET /api/admin/getTimer` - Get timer settings (admin)
- `POST /api/flagging` - Save tab switch event (user)
- `GET /api/flagging` - Get all tab switch events (admin)

## Testing Checklist

1. **Authentication**
   - [ ] Admin login with default credentials
   - [ ] User signup
   - [ ] User login

2. **Admin Functionality**
   - [ ] View questions list
   - [ ] Add new question
   - [ ] Edit existing question
   - [ ] Delete question
   - [ ] Set timer duration
   - [ ] View proctoring events

3. **User Functionality**
   - [ ] View instructions
   - [ ] View past scores (if any)
   - [ ] Start quiz
   - [ ] Answer questions
   - [ ] Navigate between questions (prev/next)
   - [ ] Sidebar navigation (green/yellow indicators)
   - [ ] Proctoring camera display
   - [ ] Timer countdown
   - [ ] Auto-submit when timer expires
   - [ ] Manual submit
   - [ ] View results with correct/wrong indicators
   - [ ] Sidebar in results mode (green/red/yellow)

4. **Proctoring**
   - [ ] Tab switch detection
   - [ ] Screenshot capture on tab switch
   - [ ] Admin can view screenshots

## Notes

- H2 database is in-memory, so data resets on application restart
- Default timer is 5 minutes
- Screenshots are captured when user switches tabs during quiz
- Proctoring camera is frontend-only (doesn't send data to backend)

