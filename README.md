# Northstar Laptops & Repair - Support Deflection MVP

This is the complete, working MVP for the Northstar Sprint engagement. It demonstrates a clean-architecture approach to building a support deflection chatbot with a React frontend and Node.js backend, operating within a Laptop Repair domain.

## Architecture

- **Frontend:** React 18, Vite, TypeScript
- **Backend:** Node.js, Express, TypeScript
- **Database:** Local JSON File Persistence (`orders_db.json`) for seamless local tracking
- **Deployment:** Native Node.js (No Docker required)

## Getting Started

1. Ensure you have Node.js and NPM installed.
2. Clone the repository and navigate to the project directory.
3. Start the backend:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
4. In a new terminal, start the frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
5. The frontend will be available at [http://localhost:3001](http://localhost:3001).
6. The backend API will be available at [http://localhost:3000](http://localhost:3000).

## Testing the Chatbot

You can test the chatbot directly in the UI. Try asking:
- "Where is order 123456?"
- "How do I return RET-001?"
- "Do you have the MacBook Pro in 16GB?"
- "I want to buy an HP Envy" (This will automatically generate a tracking ticket!)

## The Secret Admin Dashboard

To prove that the chatbot reads and writes live data, we have included an Admin Dashboard.
1. Navigate to [http://localhost:3001/admin](http://localhost:3001/admin).
2. Enter the password: `northstar`
3. Update the status of any order.
4. Go back to the chat and ask the bot about that order to see the status instantly update!

## Clean Code Principles Applied

- **Single Responsibility**: Repositories only do data access; Services only do business logic.
- **Testability**: Dependencies are injected, making the codebase mock-friendly.
- **Auditability**: Clean project structure and commit history traceability.
