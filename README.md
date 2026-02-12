

# Project Report

## Title: JWT Based User Authentication System

---

## 1. Introduction

This project is based on implementing a user authentication system using JSON Web Tokens (JWT). The main purpose of this project is to understand how login systems work in real-world applications and how user data can be protected.

In modern web applications, authentication is very important because it ensures that only valid users can access private pages like dashboard, profile, or order history. Without authentication, any user could access sensitive information, which is not secure.

In this project, a simple e-commerce style login system is created where users log in using email and password, and after successful login they are redirected to a dashboard.

---

## 2. Objectives of the Project

The main objectives of this project are:

* To implement a login system using JWT
* To store authentication token in local storage
* To show user details after login
* To protect dashboard using private routes
* To implement logout functionality
* To handle token expiration

---

## 3. Technologies Used

The following technologies are used in this project:

* React (Frontend framework)
* JavaScript
* JWT (JSON Web Token)
* Local Storage
* CSS (for styling and animation)

No external UI libraries were used so that the logic remains simple and easy to understand.

---

## 4. System Overview

The system works in the following way:

1. User enters email and password on login page
2. The system checks credentials using authService
3. If credentials are correct, a JWT token is created
4. The token is saved in local storage
5. User is redirected to dashboard
6. Token is decoded to show user information
7. If token expires, user is logged out automatically

This flow is similar to how real-world authentication systems work.

---

## 5. Functional Description

### Login Module

The login module takes user input (email and password). If the input matches the demo user, the system generates a token and stores it. If not, an error message is displayed.

### Dashboard Module

The dashboard displays user information such as name, email, and token expiry time. This data is extracted from the JWT token.

### Token Handling

The token is stored in local storage so that the user remains logged in even after refreshing the page.

### Logout

When the user clicks logout, the token is removed from storage and the user is redirected to login page.

### Protected Routes

The dashboard page is protected using a private route. If user tries to access it without login, they are redirected to login page.

---

## 6. User Interface

The user interface consists of:

* A login form with email and password
* A dashboard page with user details
* Buttons with hover effects
* Smooth animations using CSS

Basic animations like fade-in and slide-up are added to improve user experience.

---

## 7. Security Features

This project includes basic security concepts such as:

* Token-based authentication
* Token expiration check
* No access to dashboard without token
* Automatic logout if token expires

Although this is a demo project, it reflects real security practices used in web applications.

---

## 8. Limitations

* Backend is simulated (no real server)
* Only one demo user is supported
* Token is not encrypted (for learning purpose)
* Not suitable for production use

---

## 9. Conclusion

This project helped in understanding how authentication works in modern applications. JWT is a powerful method for handling user sessions without storing data on the server.

Through this project, I learned how to:

* Implement login logic
* Work with tokens
* Protect routes
* Handle logout and expiry
* Improve UI using CSS

Overall, this project gave practical knowledge of real-world authentication systems and improved my understanding of API-based security.
