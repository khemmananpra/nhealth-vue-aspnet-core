# NHealth System (Frontend)

## Overview
This project is the **frontend part of the NHealth System**, a hospital equipment and asset management platform.
It is designed to help hospitals manage medical equipment in an organized way, including tracking usage, maintenance, repairs, and user access permissions.<img width="1896" height="914" alt="Screenshot 2025-09-11 142735" src="https://github.com/user-attachments/assets/b0cd36f9-754e-4f61-b514-e2c6fb3a2341" />
<img width="1896" height="914" alt="Screenshot 2025-09-11 142735" src="https://github.com/user-attachments/assets/51e02376-1f5e-4b01-942b-c838284b770e" />

The system is used internally in a hospital environment and integrates with an existing backend system.

---

## System Purpose
The system supports hospital operations related to medical equipment management, including:

- Equipment borrowing and returning  
- Repair and maintenance requests (PM / CAL)  
- Daily equipment inspection  
- Equipment tracking and status management  
- Role-Based Access Control (RBAC)  
  - Each user role has different permissions for accessing menus and features  

---

## Tech Stack
- **Frontend:** Vue.js  
- **Backend:** ASP.NET Core (C#) (provided and maintained by the company backend team)  
- **API Documentation:** Swagger (OpenAPI)  
- **Communication:** RESTful APIs  

---

## My Role
In this project, I worked as a **Frontend Developer**.

My responsibilities included:

- Developing UI components using Vue.js  
- Building and implementing system features based on requirements  
- Connecting and consuming APIs defined through Swagger (OpenAPI)  
- Handling data flow between frontend and backend services  
- Working with a company-provided backend server for development and testing  
- Collaborating with the backend team, who continued developing and maintaining the existing system  
- Ensuring UI behavior aligns with backend responses and RBAC permission rules  

> Note: The backend system (ASP.NET Core C#) was developed and maintained by the company’s backend team. My responsibility focused only on frontend development and API integration.

---

## Backend Integration
The frontend communicates with the backend through REST APIs documented in Swagger (OpenAPI).

These APIs are used for:

- Equipment and asset management  
- Maintenance and repair tracking  
- User roles and permissions (RBAC)  
- Borrow and return transactions  

---

## Screenshots

### Login Page
The login page is used for user authentication before accessing the system. It also determines user roles and permissions.

<img width="1896" height="914" alt="Screenshot 2025-09-11 142735" src="https://github.com/user-attachments/assets/b8c7ec82-8167-4958-881f-e2fd474f9f97" />


### Dynamic Menus with Role-Based Access Control (RBAC)
After users log in, the system checks their role and shows only the menus they are allowed to see. The sidebar uses simple dropdown menus to group related pages together. If a user does not have permission for certain parts of the system—like *PM/CAL*, *Repair*, or *System*—those menus will be completely hidden from their view.
<img width="297" height="784" alt="Screenshot 2025-09-12 121312" src="https://github.com/user-attachments/assets/dc9e2324-1545-4205-864f-6ca29f5933df" />


### Daily Check Management (Create Page Example)
This is an example of the **Create** page from the CRUD system. It allows users to set up new schedule templates for checking medical equipment. Users can select templates, set start dates, and schedule how often the checks should repeat. Once saved, this data will be used to track and remind staff to check medical machines on time.
<img width="1919" height="906" alt="Screenshot 2025-09-17 173749" src="https://github.com/user-attachments/assets/93b09642-31c8-493f-b1e0-fc5a34be8427" />


### Form Validation Example
The system includes built-in **Form Validation** to prevent incorrect or missing data. When a user tries to click "Save" without filling in the required fields (marked with a red asterisk `*`), the system will automatically block the action, highlight the empty boxes in red, and show a *"Value is required"* warning message. A notification toast will also pop up at the bottom right to remind the user to check their inputs.
<img width="1919" height="908" alt="Screenshot 2025-09-17 173802" src="https://github.com/user-attachments/assets/81f36cda-577e-415d-97f1-0f4b520d49be" />


### User Permissions Array Example
Here is an example of how the system stores and manages user permissions in the frontend state. The system receives an array of string permissions based on the user's role to dynamically control features and view rights:
<img width="636" height="809" alt="Screenshot 2025-09-11 143548" src="https://github.com/user-attachments/assets/b2ce2fcb-71a5-44f0-893b-28c9393ecaa9" />


---

## Summary
This project demonstrates real-world frontend development experience using Vue.js, including API integration through Swagger (OpenAPI), working with an ASP.NET Core backend, and implementing role-based access control within an enterprise hospital system.
