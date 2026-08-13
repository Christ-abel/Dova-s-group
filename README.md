# Northstar Support Deflection MVP

This is the complete, working MVP for the Northstar Sprint engagement. It demonstrates a clean-architecture approach to building a support deflection chatbot with a React frontend, Node.js backend, and PostgreSQL database.

## Architecture

- **Frontend:** React 18, Vite, TypeScript
- **Backend:** Node.js, Express, TypeScript
- **Database:** PostgreSQL 15
- **Deployment:** Docker Compose

## Getting Started

1. Ensure you have Docker and Docker Compose installed.
2. Clone the repository and navigate to the project directory.
3. Run the following command to start the stack:
   \`\`\`bash
   docker-compose up --build -d
   \`\`\`
4. The database will automatically initialize and seed itself on the first run.
5. The frontend will be available at [http://localhost:3001](http://localhost:3001).
6. The backend API will be available at [http://localhost:3000](http://localhost:3000).

## Testing the Chatbot

You can test the chatbot directly in the UI. Try asking:
- "Where is order #123456?"
- "How do I return RET-001?"
- "Is PROD-100 size M in stock?"

## Clean Code Principles Applied

- **Single Responsibility**: Repositories only do data access; Services only do business logic.
- **Testability**: Dependencies are injected, making the codebase mock-friendly.
- **Auditability**: Clean project structure and commit history traceability.
