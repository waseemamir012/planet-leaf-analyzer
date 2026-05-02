# Planet Leaf Analyzer 🌿

An advanced AI-powered web application for detecting diseases in plant leaves. Built for agricultural efficiency and farmer support.

## Features
- **Multi-Species Support**: Analyze Rice, Guava, Mango, Citrus, and Tomato leaves.
- **AI Diagnostics**: Uses ONNX models for high-accuracy disease detection.
- **Farm Action Plans**: Provides detailed descriptions and recommended treatments for each detected disease.
- **Responsive Design**: Premium, modern UI optimized for both desktop and mobile use.
- **Secure Authentication**: User registration and login for saving scan history.

## Technology Stack
- **Frontend**: Vanilla HTML5, CSS3 (Glassmorphism), JavaScript (ES6+).
- **Backend**: Node.js, Express.js.
- **AI/ML**: ONNX Runtime, Sharp (Image Processing).
- **Database**: MongoDB (Atlas for cloud deployment).

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB account (Atlas recommended)

### Local Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm run install-all
   ```
3. Create a `.env` file in the `backend` directory:
   ```env
   MONGODB_URI=your_mongodb_uri
   JWT_SECRET=your_secret_key
   PORT=5000
   ```
4. Start the server:
   ```bash
   npm start
   ```

## Deployment
This project is designed to be easily deployed to platforms like **Render**, **Vercel**, or **Heroku**. 
Refer to [deployment_plan.md](./deployment_plan.md) for detailed steps.

## License
Graduation Project - ISC License.

## Contact
**Waseem Amir** - [waseem.amir@msa.edu.eg](mailto:waseem.amir@msa.edu.eg)
