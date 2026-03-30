# 🛍️ Online Product - OAuth2 Authentication System

A modern full-stack web application featuring secure OAuth2 authentication with Google and Facebook login integration. Built with Spring Boot backend and React frontend.

## ✨ Features

- **OAuth2 Authentication**
  - Google login integration
  - Facebook login integration
  - Social account sign-up

- **Secure Authentication**
  - JWT token-based authentication
  - Token refresh mechanism
  - Protected routes and resources

- **User Management**
  - Local email/password registration
  - User profile management
  - Account information display

- **Modern UI/UX**
  - Beautiful gradient design
  - Responsive layout (mobile, tablet, desktop)
  - Smooth animations and transitions
  - Professional button styling

- **Database**
  - H2 in-memory database (development)
  - Spring Data JPA integration
  - Hibernate ORM

## 🛠️ Tech Stack

### Backend

- **Java 8** - Programming language
- **Spring Boot 2.5.4** - Application framework
- **Spring Security** - Authentication & authorization
- **Spring Data JPA** - Database ORM
- **H2 Database** - In-memory database
- **OAuth2 Client** - OAuth2 integration
- **Maven** - Build tool

### Frontend

- **React 18.2.0** - UI library
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **react-s-alert** - Notifications
- **CSS3** - Styling with modern features

## 📋 Prerequisites

- **Java Development Kit (JDK) 8** or higher
- **Node.js 14+** and npm
- **Maven 3.6+**
- **Git**

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Hiru46/Google_Facebook_Auth.git
cd "Module 10 - Project"
```

### 2. Backend Setup

#### Install Backend Dependencies

```bash
cd "onlineproduct.google-facebook.login"
mvn clean install
```

#### Configure OAuth2 Credentials

Edit `src/main/resources/application.yml`:

```yaml
spring:
  security:
    oauth2:
      client:
        registration:
          google:
            clientId: YOUR_GOOGLE_CLIENT_ID
            clientSecret: YOUR_GOOGLE_CLIENT_SECRET
            redirectUri: http://localhost:8080/oauth2/callback/google
          facebook:
            clientId: YOUR_FACEBOOK_APP_ID
            clientSecret: YOUR_FACEBOOK_APP_SECRET
            redirectUri: http://localhost:8080/oauth2/callback/facebook
```

### 3. Frontend Setup

```bash
cd ../src
npm install
```

## 🔐 OAuth2 Configuration

### Google OAuth Setup

1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable the Google+ API
4. Create OAuth 2.0 credentials (Desktop application)
5. Authorized redirect URIs:
   ```
   http://localhost:8080/oauth2/callback/google
   ```
6. Copy Client ID and Client Secret

### Facebook OAuth Setup

1. Visit [Facebook Developers](https://developers.facebook.com/)
2. Create a new app
3. Add Facebook Login product
4. Configure Valid OAuth Redirect URIs:
   ```
   http://localhost:8080/oauth2/callback/facebook
   ```
5. Copy App ID and App Secret
6. Create test users for development

## 📁 Project Structure

```
Module 10 - Project/
├── onlineproduct.google-facebook.login/    # Backend (Spring Boot)
│   ├── src/main/java/com/jisc/onlineproduct/login/
│   │   ├── Application.java                # Main application class
│   │   ├── configuration/                  # Spring configuration
│   │   │   ├── SecurityConfig.java
│   │   │   ├── WebMvcConfig.java
│   │   │   └── OAuth2.java
│   │   ├── controller/                     # REST Controllers
│   │   │   ├── AuthController.java
│   │   │   ├── UsersController.java
│   │   │   └── ProductController.java
│   │   ├── service/                        # Business logic
│   │   ├── repository/                     # Data access
│   │   ├── oauth2security/                 # OAuth2 handlers
│   │   ├── jwtsecurity/                    # JWT utilities
│   │   └── payload/                        # DTOs
│   └── src/main/resources/
│       ├── application.yml                 # Configuration
│       └── application.properties
│
├── src/                                    # Frontend (React)
│   ├── app/                                # Main app component
│   │   ├── App.js
│   │   ├── AppHeader.js
│   │   ├── PrivateRoute.js
│   │   └── NotFound.js
│   ├── home/                               # Home page
│   │   └── Home.js
│   ├── user/
│   │   ├── login/                          # Login page
│   │   ├── signup/                         # Sign up page
│   │   └── profile/                        # User profile
│   ├── service/                            # API service
│   │   └── OnlineService.js
│   └── index.js
│
├── pom.xml                                 # Maven configuration
├── package.json                            # npm configuration
└── README.md
```

## ▶️ Running the Application

### Terminal 1: Start Backend (Spring Boot)

```bash
cd "onlineproduct.google-facebook.login"
mvn spring-boot:run
```

Backend will run on: **http://localhost:8080**

### Terminal 2: Start Frontend (React Dev Server)

```bash
cd src
npm start
```

Frontend will run on: **http://localhost:3000**

## 🌐 API Endpoints

### Authentication

| Method | Endpoint                       | Description               |
| ------ | ------------------------------ | ------------------------- |
| POST   | `/online/auth/signup`          | Register new user         |
| POST   | `/online/auth/login`           | Login with email/password |
| GET    | `/oauth2/authorize/{provider}` | OAuth2 authorization      |
| GET    | `/oauth2/callback/{provider}`  | OAuth2 callback           |

### User

| Method | Endpoint         | Description              |
| ------ | ---------------- | ------------------------ |
| GET    | `/api/user/me`   | Get current user profile |
| GET    | `/api/user/{id}` | Get user by ID           |
| PUT    | `/api/user/{id}` | Update user profile      |

### Product

| Method | Endpoint            | Description            |
| ------ | ------------------- | ---------------------- |
| GET    | `/api/product`      | Get all products       |
| GET    | `/api/product/{id}` | Get product by ID      |
| POST   | `/api/product`      | Create product (Admin) |

### Health Check

| Method | Endpoint      | Description           |
| ------ | ------------- | --------------------- |
| GET    | `/`           | API health status     |
| GET    | `/api/health` | Health check endpoint |

## 📱 How to Use

### 1. Home Page

- Welcome message with features
- Login and Sign Up buttons
- Feature highlights

### 2. Sign Up

- Create account with email and password
- Or sign up with Google/Facebook
- Automatic account creation from social login

### 3. Login

- Email/password login
- Google OAuth login
- Facebook OAuth login
- Automatic redirect on success

### 4. Profile

- View account information
- Display user avatar
- Email and authentication provider info
- Logout option in navigation

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the `src` directory:

```
REACT_APP_API_URL=http://localhost:8080
```

### JWT Token

The application uses JWT tokens stored in `localStorage`:

- Token key: `ACCESS_TOKEN`
- Token expires after: 24 hours (configurable)

### CORS Configuration

CORS is enabled for `localhost:3000` in the backend configuration.

## 🧪 Testing

### Test Accounts

#### Google

- Use any Google account
- First login will create new user in the system

#### Facebook (Development)

- Use test users created in Facebook Developer Console
- Make sure test user has email permission

#### Local Registration

- Create custom email/password account
- Stored in H2 database

## ⚠️ Troubleshooting

### Issue: "Facebook Login is currently unavailable"

**Solution:**

- Verify app is in Development Mode or Live
- Check Valid OAuth Redirect URIs in Facebook Console
- Ensure test user is created and you're logged in as that user

### Issue: "Port 8080 is already in use"

**Solution:**

```bash
# Change port in application.yml
server:
  port: 8081
```

### Issue: "Cannot connect to localhost:3000"

**Solution:**

- Make sure `npm start` is running in the `src` directory
- Check that port 3000 is not blocked by firewall

### Issue: "Invalid CORS request"

**Solution:**

- Verify frontend is running on `http://localhost:3000`
- Check CORS configuration in `WebMvcConfig.java`

## 📦 Build for Production

### Backend Build

```bash
cd onlineproduct.google-facebook.login
mvn clean package
java -jar target/onlineproduct-login-1.0.0.jar
```

### Frontend Build

```bash
cd src
npm run build
```

Production build will be in `src/build/` directory.

## 🚀 Deployment

### AWS Deployment

- Create EC2 instance
- Install Java and Node.js
- Deploy backend JAR
- Deploy React build to S3 or serve from Node

### Heroku Deployment

```bash
heroku create your-app-name
git push heroku main
```

### Docker Deployment

Create `Dockerfile` for containerization.

## 🎨 Customization

### Change Color Scheme

Edit CSS files to modify the purple gradient:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Modify Features

- Edit feature cards in `src/home/Home.js`
- Update UI components in `src/app/` directory

### Add More OAuth Providers

- Update `application.yml` with provider credentials
- Add provider buttons in Login component

## 📚 Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Security OAuth2](https://spring.io/projects/spring-security-oauth)
- [React Documentation](https://react.dev)
- [React Router](https://reactrouter.com/)
- [Google OAuth Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Facebook Login Documentation](https://developers.facebook.com/docs/facebook-login)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💼 Author

**JISC Campus Module 10 - Project**

## 🎯 Future Enhancements

- [ ] Add GitHub OAuth login
- [ ] Implement email verification
- [ ] Add password reset functionality
- [ ] Multi-factor authentication (MFA)
- [ ] Social media sharing features
- [ ] Product wishlist functionality
- [ ] User role management
- [ ] Admin dashboard
- [ ] Payment integration
- [ ] Mobile app (React Native)

## 🐛 Bug Reports

Please report bugs by creating an issue in the repository with:

- Description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots/logs if applicable

## ❓ FAQ

**Q: Can I use this in production?**
A: Yes, but update the H2 database to PostgreSQL/MySQL and secure your OAuth credentials.

**Q: How do I change the database?**
A: Update `application.yml` with your database connection details and add the appropriate Spring Data JPA dependency.

**Q: Can I add more OAuth providers?**
A: Yes, add them to `application.yml` and create corresponding controller methods.

**Q: How long is the JWT token valid?**
A: 24 hours by default. Configure in `application.yml` using `tokenExpirationMsec`.

---

**Last Updated:** June 2022  
**Version:** 1.0.0  
**Status:** Active Development
