# Sales Dashboard Application

A full-stack sales dashboard built with React and Node.js/Express.

## Features
- KPI Summary (Total Leads, Contacted, Sales Closed, Revenue)
- Lead Status Distribution Table
- Sales Trend Line Chart
- Status Distribution Pie Chart
- Date Range Filtering (7 Days / 30 Days)

## Tech Stack
- **Frontend**: React, Axios, Recharts, CSS
- **Backend**: Node.js, Express, Date-fns

## Setup and Installation

### Prerequisites
- Node.js installed on your machine

### 1. Backend Setup
```bash
cd backend
npm install
npm run dev
```
The backend server will run on `http://localhost:5000`.

### 2. Frontend Setup
```bash
cd frontend
npm install
npm start
```
The frontend application will run on `http://localhost:3000`.

## Project Structure
- `backend/`: Express server logic and in-memory data.
- `frontend/`: React application with modular components and services.
