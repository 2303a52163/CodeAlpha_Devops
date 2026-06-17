# CodeAlpha_CICD_Pipeline

**DevOps Internship — Task 1: CI/CD Pipeline using Azure**

## Tech Stack
- Node.js + Express (Web App)
- Docker (Containerization)
- Azure Pipelines (CI/CD)
- Azure Container Registry (Image Storage)
- Azure App Service (Deployment)

## Pipeline Flow
```
Push to GitHub (main)
       ↓
Stage 1: npm install → npm test → smoke test
       ↓
Stage 2: Docker build → Push to ACR
       ↓
Stage 3: App Service pulls from ACR → deploys
       ↓
Stage 4: Health check + pipeline summary
       ↓
Live at: https://codealpha-cicd.azurewebsites.net
```

## Run Locally
```
npm install
npm start
# Visit http://localhost:3000
```

## Project Files
| File | Purpose |
|---|---|
| `server.js` | Node.js Express web app |
| `package.json` | Dependencies |
| `Dockerfile` | Containerizes the app |
| `azure-pipelines.yml` | 4-stage CI/CD pipeline |

## Intern Details
- Name: U. Maheesh Varma
- Enrollment: 2303A52163
- Internship: CodeAlpha DevOps — Task 1
