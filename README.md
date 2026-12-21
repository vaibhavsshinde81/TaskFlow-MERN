# TaskFlow | MERN Task Management
Prepared for Vaibhav Shinde — Frigga Cloud software developer assessment.

TaskFlow addresses scattered personal tasks through a single dashboard. Create, edit, delete, search and filter tasks; assign priority and track status. Dashboard counts update with task changes.

## Architecture
React + Vite → HTTP JSON API → Express / Node.js → Mongoose → MongoDB.
`client/src` contains the interface; `server/index.js` contains routes and schema; `server/validation.js` validates incoming data; `server/validation.test.js` contains unit tests.

## Run locally
Install Node.js 22+ and MongoDB Community Server (or use a MongoDB Atlas connection string). Start MongoDB. From the project root:
```sh
npm install
```
Copy `.env.example` to `.env` and set MONGODB_URI. Keep port 5000 for the Vite proxy. Never commit credentials.
```sh
npm run dev
```
Open http://localhost:5173. Run `npm test` for validation tests and `npm run build` for the frontend build.

## API
| Method | Path | Success |
|---|---|---|
| GET | /api/tasks | 200 list |
| POST | /api/tasks | 201 created |
| PUT | /api/tasks/:id | 200 updated |
| DELETE | /api/tasks/:id | 204 deleted |

POST and PUT accept title, description, priority (Low/Medium/High), status (Todo/Doing/Done). Invalid input returns 400; missing tasks return 404; unexpected failures return 500.

## Demo walkthrough (not a recorded demonstration)
Create a task named Prepare assessment, choose High priority, edit status to Doing then Done, search for it, reload to verify persistence, and delete it. Capture a screenshot after running locally.

## Testing and limitations
Eight validation unit tests passed under Node 22. Dependency installation was unsuccessful in the generation environment; frontend build, live API, MongoDB integration and browser workflows have not been verified. See TESTING.md. This is a single-user local prototype with no authentication; do not expose it publicly as a running service without access controls. No hosted demo or screenshot is claimed.

## AI development experience
ChatGPT assisted with initial source generation and validation tests. Mandatory Code0 extension usage has not been performed. See CODE0.md for five proposed activities, not completed usage claims. Review and understand the code before submission.
