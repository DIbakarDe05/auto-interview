# Auto Interview

[Open the live demo](https://auto-interview.vercel.app/) · [Run locally](#run-locally) · [API routes](#api-routes)

Auto Interview turns a job description and your experience into an interview practice plan. Upload a PDF resume or write a short self-description, then use the report to decide what to study and which answers to rehearse.

## Try it in two minutes

1. [Create an account](https://auto-interview.vercel.app/#/register) or [sign in](https://auto-interview.vercel.app/#/login).
2. Paste the sample text below into the two fields. You can leave the file upload empty.
3. Select **Generate My Interview Strategy**.
4. Pick a question and answer it out loud before expanding the card. Compare your answer with the suggested approach and check what the interviewer is looking for.

| Field | Sample text |
| --- | --- |
| Target Job Description | Junior full-stack developer building React dashboards and Node.js APIs. The role involves MongoDB query optimization, TypeScript and automated testing. |
| Quick Self-Description | I built a React task manager with Express, MongoDB and JWT login. I write JavaScript and test my APIs manually. I have little experience with TypeScript or database indexes. |

For this example, look for questions about the task manager and a plan for practicing skills such as indexing or automated testing. The exact questions vary between runs.

## What's in a report

| Section | What you get |
| --- | --- |
| Match score | A 0–100 estimate of how closely your experience matches the role |
| Technical questions | Role-specific prompts, what each question assesses and a suggested answer |
| Behavioral questions | Scenarios for practicing how you explain decisions and past experience |
| Skill gaps | Areas to review, grouped by low, medium or high severity |
| Preparation plan | A daily focus and a list of practice tasks |

Saved reports appear under **My Recent Interview Plans** on the home page. You can reopen a report without generating it again. Treat the score as a study aid. It cannot predict a hiring decision.

**Uploads and privacy** — Use a text-based PDF up to 3 MB. The server extracts text from PDFs and does not parse DOCX or perform OCR. It sends the extracted text, self-description and job description to Google Gemini. MongoDB stores those inputs alongside the report. For a demo, use fictional details or remove sensitive information first.

## How it works

1. **React, Vite and SCSS** power the interface. React Router handles navigation and Axios sends the form to Express.
2. **Express** checks the JWT cookie, then Multer reads the optional upload into memory. The controller extracts text with `pdf-parse`.
3. **Google Gemini** generates a structured report. The AI service uses Zod to describe the expected output and validate the response.
4. **Mongoose** saves the report in MongoDB with the signed-in user's ID. The dashboard requests a summary list and loads individual reports on demand.

## Run locally

You'll need Node.js 24 with npm, a running MongoDB instance or Atlas connection, and a [Gemini API key](https://aistudio.google.com/apikey).

### 1. Clone and install

```sh
git clone https://github.com/DIbakarDe05/auto-interview.git
cd auto-interview
npm --prefix Backend ci
npm --prefix Frontend ci
```

### 2. Configure the backend

Create `Backend/.env` with the following entries. Replace the example values with your own. Keep this file out of Git.

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/auto-interview
JWT_SECRET=replace_with_a_random_secret
GEMINI_API_KEY=replace_with_your_gemini_key
FRONTEND_URL=http://localhost:5173
PORT=3000
```

To generate a value for `JWT_SECRET`, run this command once and copy the output into the file.

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

### 3. Start both apps

Open two terminals at the repository root. Run the following commands in separate terminals.

**Terminal 1 — API**

```sh
cd Backend
node server.js
```

**Terminal 2 — Website**

```sh
cd Frontend
npm run dev
```

Open [localhost:5173](http://localhost:5173). The development frontend calls `http://localhost:3000`. If Vite starts on another port, update `FRONTEND_URL` and restart the backend.

## API routes

The API sets a `token` cookie on registration or login. Include that cookie when calling protected routes.

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Create an account with username, email and password |
| POST | `/api/auth/login` | Sign in with email and password |
| GET | `/api/auth/get-me` | Fetch the signed-in user's profile |
| GET | `/api/auth/logout` | Clear the session and revoke the token |
| POST | `/api/interview` | Generate and save an interview report |
| GET | `/api/interview` | List the current user's reports, newest first |
| GET | `/api/interview/report/:interviewId` | Open a report belonging to the current user |

For report creation, send `multipart/form-data` with `jobDescription` and either `selfDescription`, a PDF file named `resume`, or both.

## Deployment

The demo uses Vercel for the website, Render for the API and MongoDB Atlas for storage.

| Service | Root directory | Build | Start or output |
| --- | --- | --- | --- |
| Frontend | `Frontend` | `npm run build` | `dist` |
| Backend | `Backend` | `npm ci` | `node server.js` |

Set the backend secrets on the API host, set `FRONTEND_URL` to the website origin, and allow the API host to connect to MongoDB. Let the host provide `PORT`.

The production frontend sends requests to `/api` on its own domain. Configure the frontend host to forward those requests to the backend, preserving the full path and cookies. For example, `/api/auth/get-me` should reach `https://your-api-host.example/api/auth/get-me`. The website uses hash routes such as `/#/login`, so page refreshes need no additional routing rules.

## Explore the code

- [Frontend routes](Frontend/src/app.routes.jsx) and [interview pages](Frontend/src/features/interview/pages)
- [Interview API client](Frontend/src/features/interview/services/interview.api.js)
- [Express routes](Backend/src/routes/interview.routes.js) and [report controller](Backend/src/controllers/interview.controller.js)
- [Gemini prompt and Zod schema](Backend/src/services/ai.service.js)
- [MongoDB report model](Backend/src/models/interviewReport.model.js)
