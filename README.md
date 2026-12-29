# Internship Portal - Secure Application Integration

Full-stack Internship Portal with secure frontend + backend integration.

## Features
- Internship list with loading & error states
- Form validation on client + server
- Rate limiting on apply API
- Security headers with Helmet
- Logging & Health check

## How to run
```bash
cd backend
npm install
npm start


## Example

### 1. Health Check
Request: `GET http://localhost:3000/health`
Response: `{"status":"ok"}`

### 2. Get Internships
Request: `GET http://localhost:3000/api/internships`
Response: `[{"id":1,"title":"Frontend Intern","company":"TechNova"}]`

### 3. Apply

Request: POST http://localhost:3000/api/apply
Body: {"name":"Sujata","email":"sujata@example.com","internshipId":1}
Response: {"success":true,"message":"Application submitted successfully"}


## Screenshots

### Frontend
![Frontend](Screenshot/frontend.png.png)

### Health Check
![Health](Screenshot/health.png.png)

### Tests Passed
![Tests](Screenshot/test-passed.png.png)
