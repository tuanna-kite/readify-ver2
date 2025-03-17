# **Project Overview: Readify**

## **Introduction**

Readify is a modern web application designed to enhance the reading experience by providing an intuitive, seamless, and efficient platform for users. It features a **Next.js-based frontend** and a **NestJS-powered backend**, incorporating industry-standard technologies for optimized performance, scalability, and maintainability.

This document provides an overview of the project's structure, technologies used, and setup instructions.

---

## **Project Structure**

### **1. Client Application** (`/apps/web`)

The frontend is built using Next.js and follows best practices in UI/UX development. It leverages the following technologies:

- **[Next.js](https://nextjs.org/docs)** – React framework for server-side rendering and static site generation.
- **[ShadCN](https://ui.shadcn.com/)** – A collection of customizable UI components.
- **[React Hook Form](https://react-hook-form.com/docs/get-started)** – A performant form management library.
- **[Zustand](https://docs.pmnd.rs/zustand/getting-started/introduction)** – A lightweight state management library.
- **[React Query](https://tanstack.com/query/latest/docs/react/overview)** – Data fetching and caching library for React.
- **[Zod](https://zod.dev/)** – TypeScript-first schema validation for form handling and API validation.

---

### **2. Backend Application** (`/apps/backend`)

The backend is powered by **NestJS**, ensuring a modular and scalable architecture. It integrates the following core technologies:

- **[NestJS](https://docs.nestjs.com/)** – A progressive Node.js framework for building efficient, reliable, and scalable applications.
- **[TypeORM](https://typeorm.io/)** – An ORM for TypeScript and JavaScript with support for PostgresSQL and other databases.
- **[Class Validator & Class Transformer](https://github.com/typestack/class-validator)** – Provides object validation and transformation.
- **[PostgreSQL](https://www.postgresql.org/docs/)** – A powerful, open-source relational database system.
- **[Redis](https://redis.io/docs/)** – In-memory data structure store for caching and real-time processing.
- **[JWT (JSON Web Tokens)](https://jwt.io/)** – Secure authentication and authorization mechanism.

---

## **Installation & Setup**

### **Prerequisites**

Ensure the following services are running before starting the project:

- PostgreSQL
- Redis Server

### **Setup Steps**

1. Copy the environment example file and create a development environment file:
   ```bash
   cp .env.example .env.development
   ```
2. Install dependencies and start the development server:
   ```bash
   npm run dev
   ```
3. _(Optional)_ Generate API documentation using **Compodoc**:
   ```bash
   npm run docs
   ```

### **API Documentation**

Once the backend is running, you can access the API documentation at:  
📌 **[http://localhost:3001/docs](http://localhost:3001/docs)**

---

## **Contributing**

Feel free to contribute by reporting issues, submitting feature requests, or improving documentation.

---

This structured README provides clear guidance on the project and its setup while ensuring maintainability and ease of use. 🚀
