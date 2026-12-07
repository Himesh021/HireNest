# HireNest – Full-Stack Job Portal

A full-stack recruitment platform that connects job seekers and recruiters through a streamlined hiring experience. HireNest allows candidates to discover jobs, apply for opportunities, and track applications, while recruiters can manage companies, publish job listings, and review applicants.

**Live Demo:** https://hirenest-9bnu.onrender.com/

**Repository:** https://github.com/Himesh021/HireNest

---

## Features

### 👨‍💻 Job Seekers

- User registration and login
- Secure authentication using JWT
- Browse and search available jobs
- View detailed job descriptions
- Apply for job opportunities
- Track applied jobs and application status
- Manage profile information and resume

### 🏢 Recruiters

- Recruiter registration and login
- Register and manage companies
- Create and publish job listings
- View and manage posted jobs
- View applicants for job listings
- Review candidate profiles and resumes
- Update application status (Accepted / Rejected)

### ⚡ General Features

- Role-based user experience (Student / Recruiter)
- Protected frontend routes
- RESTful API architecture
- Persistent application state using Redux Persist
- Resume and profile image uploads
- Cloudinary integration for file storage
- Responsive user interface
- Centralized backend error handling

---

## Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript (JSX) |
| Styling | Tailwind CSS |
| Routing | React Router DOM |
| State Management | Redux Toolkit, Redux Persist |
| API Communication | Axios |
| Notifications | Sonner |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| File Uploads | Multer, Data URI |
| Cloud Storage | Cloudinary |
| Deployment | Render |

---

## Architecture

HireNest follows a client-server architecture.

```text
                 USER
                   |
                   v
          REACT FRONTEND
                   |
          Axios API Requests
                   |
                   v
          EXPRESS BACKEND
                   |
          Authentication
             Middleware
                   |
                   v
           API CONTROLLERS
                   |
                   v
             MONGODB
                   |
          Mongoose Models
                   |
                   v
          API JSON Response
                   |
                   v
          REACT FRONTEND
```

### Application Modules

- **User Module:** Registration, login, profile management and authentication.
- **Company Module:** Company registration and management.
- **Job Module:** Job creation, job listings and job search.
- **Application Module:** Job applications and application status management.

---

## Project Structure

```text
HireNest/
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── redux/
│   │   │   ├── authSlice.js
│   │   │   ├── jobSlice.js
│   │   │   ├── companySlice.js
│   │   │   └── applicationSlice.js
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── Backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── index.js
│   └── package.json
│
└── README.md
```

*Note: This is a high-level representation of the application structure.*

---

## API Endpoints

All endpoints are prefixed with `/api`.

### User Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users/register` | Register a new user |
| POST | `/users/login` | Authenticate user |
| POST | `/users/logout` | Logout user |
| POST | `/users/profile/update` | Update user profile |
| POST | `/auth/login` | Login endpoint alias |

### Company Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/company/register` | Register a company |
| GET | `/company/get` | Get companies |
| GET | `/company/get/:id` | Get company by ID |
| PUT | `/company/update/:id` | Update company |

### Job Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/job/post` | Create a job listing |
| GET | `/job/get` | Get job listings |
| GET | `/job/get/:id` | Get job details |
| GET | `/job/getadminjobs` | Get recruiter job listings |

### Application Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/application/apply/:jobId` | Apply for a job |
| GET | `/application/get` | Get user's applications |
| GET | `/application/:id/applicants` | Get applicants for a job |
| POST | `/application/status/:id/update` | Update application status |

---

## Authentication and Security

HireNest implements JWT-based authentication.

- Passwords are hashed using bcryptjs before being stored.
- JWT tokens are generated after successful authentication.
- Authentication middleware validates incoming protected requests.
- HTTP-only cookies are used for token handling.
- Role information distinguishes job seekers and recruiters.
- CORS is configured to allow requests from approved frontend origins.

---

## Database Models

The application uses MongoDB with Mongoose.

| Model | Purpose |
|---|---|
| User | Stores user credentials, role and profile information |
| Company | Stores recruiter company details |
| Job | Stores job descriptions, requirements and recruiter references |
| Application | Stores candidate applications and their statuses |

### Key Relationships

- A user can register a company.
- A recruiter can create multiple job listings.
- Each job belongs to a company.
- A job can receive multiple applications.
- Each application references a user and a job.

---

## File Upload Workflow

HireNest uses Multer for handling file uploads.

The upload process:

1. The frontend sends file data using FormData.
2. Multer receives the uploaded file using memory storage.
3. The backend converts the file buffer into a Data URI.
4. Cloudinary is used for cloud-based file storage when configured.
5. The resulting file URL is stored in the user's profile.

---

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Himesh021/HireNest.git

cd HireNest
```

### 2. Install frontend dependencies

```bash
cd Frontend
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd Backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `Backend` directory.

```env
PORT=5001

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

CLIENT_URL=http://localhost:5173

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
```

For the frontend, configure the API URL using its environment configuration:

```env
VITE_API_URL=http://localhost:5001
```

Never commit environment files or expose private API credentials.

### 5. Run the application

Start the backend and frontend using the development scripts defined in their respective `package.json` files.

The default local frontend URL is:

```text
http://localhost:5173
```

The default backend URL is:

```text
http://localhost:5001
```

---

## Deployment

The application is deployed using Render.

- Frontend and backend deployment should be configured with their respective environment variables.
- MongoDB provides persistent database storage.
- Cloudinary handles uploaded profile images and resumes.
- CORS must allow the deployed frontend origin.

**Live Application:** https://hirenest-9bnu.onrender.com/

---

## Future Enhancements

- AI-powered resume analysis
- Intelligent job recommendations
- Automated email notifications
- Real-time recruiter-candidate communication
- Interview scheduling
- Advanced recruiter analytics
- Admin dashboard

---

## What I Learned

Building HireNest helped me gain practical experience with:

- Designing and developing REST APIs
- Implementing JWT authentication and password hashing
- Building role-based application workflows
- Managing global state with Redux Toolkit
- Designing MongoDB schemas and document relationships
- Handling file uploads and cloud storage
- Connecting React applications with Express backends
- Debugging CORS, API integration and deployment issues

---

## Author

**Himesh Verma**

Full-Stack Developer | MERN Stack | AI & Web Development

- GitHub: https://github.com/Himesh021

---

## License

This project is licensed under the MIT License.
