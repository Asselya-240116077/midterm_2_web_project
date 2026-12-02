# Dino Time Machine

**Course:** PED 379 — Web Programming  
**Section:** 04-p 
**University:** SDU University  
**Assignment:** Midterm 2 Project

Dino Time Machine is an educational web application that introduces users to dinosaurs, prehistoric animals, geological periods, fossils, and paleontology. The project combines information, interactive media, quizzes, museum exhibits, and an AI-assisted learning experience in one responsive website.

## 1. Project Overview

Dino Time Machine helps users learn about prehistoric life through an organized collection of educational activities:

- The Dinosaur Explorer presents information about dinosaurs and other prehistoric creatures.
- The Time Machine explains the Triassic, Jurassic, and Cretaceous periods.
- The Virtual Museum presents fossil exhibits and discoveries.
- Dino AI answers suitable questions about dinosaurs and fossils.
- The quiz measures knowledge and rewards first-attempt success.
- The expedition form demonstrates accessible and real-time client-side validation.
The application is intended for student learning and general educational use. It does not replace scientific literature or a museum visit.

## 2. Main Features

- Dinosaur Explorer with 12 prehistoric creature cards.
- Period and diet filters that work together.
- A reset filter button and an empty state when no creatures match.
- Interactive creature cards with detailed modal windows.
- Clear distinction between dinosaurs and prehistoric animals such as pterosaurs.
- Wikipedia REST API integration for additional creature information.
- Dino AI, powered by Groq API, through a secure backend endpoint.
- English, Russian, and Kazakh Dino AI question support.
- Interactive Time Machine for the Triassic, Jurassic, and Cretaceous periods.
- Dynamic period images and educational information.
- Virtual Museum with eight fossil exhibits.
- Interactive museum exhibit cards and modal windows.
- Quiz with five questions and four answer options per question.
- Immediate correct and incorrect answer feedback.
- Free virtual museum ticket only for a 5/5 score on the first quiz attempt.
- Unlimited quiz retakes without creating repeated tickets.
- LocalStorage persistence for quiz progress and earned tickets.
- Downloadable SVG museum ticket.
- Expedition registration with client-side validation.
- Responsive layouts for desktop, tablet, and mobile screens.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Defines the semantic page structure and application content. |
| CSS3 | Provides layout, visual styling, responsive design, and interface states. |
| Vanilla JavaScript ES6+ | Implements client-side interactions without frontend frameworks. |
| Node.js | Runs the JavaScript backend server. |
| Express.js | Serves files and provides the `/api/ask` endpoint. |
| Dotenv | Loads private environment variables from a local `.env` file. |
| Wikipedia REST API | Retrieves public summaries for selected creature information. |
| Groq API | Generates Dino AI responses through the Node.js backend. |
| LocalStorage | Saves quiz progress and virtual tickets in the user's browser. |
| Figma | Used as the interface design and prototyping tool. |
| Git | Tracks project changes and supports version control. |
| GitHub | Hosts the shared repository and collaboration history. |

## 4. Project Structure

```text
Dino Time Machine/
├── assets/
│   ├── favicon.svg           # Website favicon
│   └── images/
│       ├── dinosaurs/       # Dinosaur and prehistoric creature images
│       ├── eras/            # Triassic, Jurassic, and Cretaceous images
│       ├── hero/            # Homepage hero imagery
│       └── museum/          # Virtual museum exhibit images
├── design/
│   └── Dino Time Machine (2).svg
├── js/
│   ├── ai.js                # Dino AI form and POST /api/ask requests
│   ├── api.js               # Wikipedia API requests and response handling
│   ├── dinosaurs.js         # Dinosaur Explorer card data and modals
│   ├── filters.js           # Period and diet filtering logic
│   ├── museum.js            # Museum exhibit cards and modals
│   ├── quiz.js              # Quiz, progress, retakes, and SVG tickets
│   ├── time-machine.js      # Period selection and dynamic era content
│   └── validation.js        # Expedition form validation
├── .env.example             # Template for required environment variables
├── .gitignore               # Excludes secrets and dependency folders
├── app.js                   # Main browser application initialization
├── index.html               # Semantic application page structure
├── package.json             # npm scripts and backend dependencies
├── package-lock.json        # Reproducible npm dependency information
├── server.js                # Express server and Groq API endpoint
├── styles.css               # Shared website styles and responsive layouts
├── AGENTS.md                # AI and project development instructions
└── README.md                # Project documentation
```

### Important Files

- `index.html` contains the website sections and existing element IDs used by the JavaScript modules.
- `styles.css` contains the complete visual design and responsive breakpoints.
- `app.js` initializes the browser application modules.
- `server.js` serves the frontend and securely forwards Dino AI requests to Groq.
- `js/dinosaurs.js` contains the 12 prehistoric creature records.
- `js/filters.js` combines period and diet filters.
- `js/museum.js` manages the eight museum exhibits and their modals.
- `js/quiz.js` manages quiz attempts, scores, LocalStorage, and SVG ticket generation.
- `js/validation.js` validates the expedition registration form.

## 5. Installation and Setup

### Requirements
- Node.js and npm
- Internet access for npm installation and external APIs
- A personal Groq API key for Dino AI functionality

### 1. Clone the GitHub repository
```bash
git clone https://github.com/Asselya-240116077/midterm_2_web_project.git
```

### 2. Open the project directory
```bash
cd midterm_2_web_project
```

### 3. Install dependencies
```bash
npm install
```

This installs the existing Express and Dotenv dependencies.

### 4. Create the local environment file

Copy `.env.example` to `.env`:

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

**macOS or Linux:**

```bash
cp .env.example .env
```

### 5. Configure the Groq API key

Open `.env` and replace the placeholder with a personal key:

```env
GROQ_API_KEY=your_personal_groq_api_key
GROQ_MODEL=openai/gpt-oss-20b
```
Do not publish the real key in GitHub, source code, documentation, or screenshots. `.env` and `node_modules` are excluded by `.gitignore`.

### 6. Start the server

```bash
npm start
```
The script runs `node server.js`.

### 7. Open the application

Visit:

```text
http://localhost:3001
```
The server listens on port `3001` by default. A different port can be selected with the `PORT` environment variable.

## 6. API Integration

### Wikipedia REST API

The Dinosaur Explorer uses JavaScript `fetch()` requests to request creature summaries from:

```text
https://en.wikipedia.org/api/rest_v1/page/summary/{title}
```
The application sends asynchronous requests and processes the returned JSON. Loading, success, empty, and error states help users understand the API response. A Wikipedia source link is preserved where summary data is available.

### Dino AI and Groq API

The frontend does not contain or expose the Groq API key. `js/ai.js` sends a POST request to:

```text
POST /api/ask
```

The request body contains the user's question. The Express backend:

- Reads `GROQ_API_KEY` from environment variables.
- Validates the question type and length.
- Sends the question to the Groq chat-completions endpoint.
- Reads the JSON response.
- Returns the AI answer to the browser.

The browser uses `fetch()`, `async/await`, JSON parsing, and `try/catch`. The AI answer is displayed with `textContent` to avoid inserting it as HTML.

The AI request supports English, Russian, and Kazakh questions. Questions unrelated to dinosaurs or prehistoric life may be refused according to the backend system instructions.

### API Error Handling

- HTTP error responses show a clear error state.
- Invalid or missing questions receive a backend validation response.
- Missing Groq configuration produces an appropriate server error.
- Network or server failures produce a user-friendly frontend message.
- The Ask AI button is disabled while waiting and enabled again after the request finishes.

## 7. Client-Side Validation

The expedition registration form uses browser-side validation. It does not send registration information to an external server.

Required fields include:

- Full name.
- Email address.
- Selected age.
- Favorite prehistoric era.
- Favorite creature.
- Agreement confirmation.

Validation rules include:

- The full name must contain at least two valid letters and cannot contain numbers.
- The email address must follow a basic local-part-at-domain-and-extension format.
- Age, era, creature, and agreement must be selected or confirmed.

The form displays custom error messages near the relevant fields. Real-time validation is used after an input error has appeared, while some fields validate when their selection changes. Invalid submission prevents form submission and focuses the first invalid control. A valid submission displays a success confirmation and resets the form.

## 8. Quiz and Ticket System

The quiz contains five questions with four answer options each. It provides progress information and immediate correct or incorrect feedback.

Quiz rules include:

- Starting a new quiz attempt increases the attempt count.
- Resuming an unfinished saved quiz restores the existing attempt and does not increase the attempt count.
- Progress is saved in LocalStorage.
- Unlimited quiz retakes are available.
- A ticket is awarded only when the first attempt receives a 5/5 score.
- Later perfect scores do not create another ticket.
- Previously earned tickets remain saved in LocalStorage.

The virtual ticket is generated as an SVG file. It can be downloaded by the user and is clearly identified as an educational virtual reward that is not valid for physical admission.

## 9. Team Members and Individual Contributions

Names and student IDs should be verified and replaced by the team before final submission.

| Student Name | Student ID | Role | Individual Contributions |
|---|---|---|---|
| Asselya Seidillayeva | 240116077 | Frontend Structure and Dino AI Developer | Developed the HTML structure, Dinosaur Explorer filters, Dino AI client integration, backend setup, project configuration, and README documentation. |
| Arsen Abdykhamed | 240116019 | UI, CSS, and API Developer | Developed the visual styling, responsive layouts, Figma-based design implementation, dinosaur information, Wikipedia API integration, and Time Machine functionality. |
| Nuraiym Nurgali | 240116064 | Museum, Quiz, and Validation Developer | Developed the Virtual Museum, quiz and ticket system, client-side registration validation, application initialization, and AGENTS.md documentation. |

All team members are expected to understand the complete project and participate in testing, documentation, design, and presentation preparation. Individual responsibilities should also be confirmed against GitHub commit history before the team presentation.

## 10. Design Reference

The project design was created with Figma and responsive web implementation principles.

- Figma design link: `[Add the public or shared Figma link here]`
- Exported design reference: `design/Dino Time Machine (2).svg`

The exported SVG should be used as the local visual reference for the submitted project. Personal or restricted Figma links should only be added if the team approves them for academic submission.

## 11. GitHub Collaboration

The project uses Git and GitHub for version control and teamwork. The repository is available at [Asselya-240116077/midterm_2_web_project](https://github.com/Asselya-240116077/midterm_2_web_project).

No live deployment link is included because no live deployment has been verified. The project currently runs locally with `npm start` at `http://localhost:3001`. Team members should use meaningful commit messages and preserve individual responsibilities when collaborating.

Individual contributions should be genuine and reflected accurately in Git history and the team table.

## 12. Testing

The following checklist should be completed before final submission:

- Start the server and open `http://localhost:3001`.
- Verify navigation and all buttons.
- Test period and diet filters individually and together.
- Verify the reset-filter and empty states.
- Open and close creature and museum modals.
- Test Wikipedia loading, success, empty, and error states.
- Test Dino AI with English, Russian, and Kazakh questions.
- Test Dino AI network and server error states.
- Check all three Time Machine periods.
- Verify all eight museum exhibits.
- Complete the quiz and verify score and answer feedback.
- Confirm that only the 5/5 first attempt creates a ticket.
- Verify unlimited retakes and preservation of earned tickets.
- Reload the browser and confirm LocalStorage persistence.
- Download and open an SVG ticket.
- Submit the registration form with invalid and valid information.
- Check browser console messages for JavaScript errors.
- Test desktop, tablet, and mobile layouts.
- Confirm that API keys are absent from frontend source files and Git.

Actual test results should be recorded separately and should not be presented as completed until the team has performed the testing.

## 13. AI Assistance Disclosure

The team used different AI assistance tools for different development and documentation purposes.

### GitHub Copilot

GitHub Copilot was used as a development assistant in VS Code for:
- Code review and refactoring.
- JavaScript code simplification.
- Project configuration improvements.
- Documentation assistance.
- Development suggestions and implementation support.

### ChatGPT
ChatGPT was used as a development and planning assistant for:
- Brainstorming educational project ideas.
- Project planning and feature suggestions.
- Code implementation assistance.
- Debugging and technical explanations.
- Documentation guidance.

### Groq AI
Groq AI is integrated into the application as a runtime educational assistant. Dino AI generates answers to questions about dinosaurs, fossils, prehistoric animals, and geological periods. Its responses are requested only through the backend `/api/ask` endpoint and must not be considered a substitute for verified scientific sources. Response quality and language accuracy may vary, especially for less common terms or translations.

The team remains responsible for reviewing, understanding, and testing all AI-assisted code and documentation. `AGENTS.md` was used as the project instruction file to guide AI-assisted development and preserve the assigned requirements.

## 14. Security

The project follows these security practices:

- API keys are stored in the local `.env` file.
- Groq credentials are never inserted into frontend JavaScript.
- Environment variables are loaded through Dotenv.
- `.env` and `node_modules` are excluded in `.gitignore`.
- `.env.example` provides variable names without real credentials.
- Incoming `/api/ask` questions are validated in the backend.
- AI output is rendered with `textContent` instead of `innerHTML`.
- Registration details remain in the browser and are not sent to an external server.
- External API responses should be checked before they are displayed.

A personal Groq API key must be kept private and should be rotated if accidentally exposed.

## 15. Known Limitations
- Groq AI responses may contain inaccuracies or incomplete explanations, and response quality and language accuracy may vary.
- Dino AI depends on Groq API availability and requires a valid personal API key.
- Wikipedia summaries require internet access and can be affected by service availability.
- LocalStorage belongs to a specific browser and is not a secure account-based database.
- Browser storage can be cleared or blocked by privacy settings.
- The Express backend must be running for `/api/ask` and website routes to work.
- The virtual museum ticket is an educational reward and has no physical admission value.
- The project is intended as a student educational application, not a complete paleontology or museum system.

## 16. Conclusion
Dino Time Machine combines HTML, CSS, JavaScript, Node.js, and Express into an educational prehistoric-world experience. The project demonstrates semantic markup, modular JavaScript, responsive design, API integration, backend request handling, browser storage, form validation, and accessible interactive components.

The application helps students explore dinosaurs and geological periods through a combination of information, visual content, museum exhibits, quizzes, registration, and AI-assisted learning. It also demonstrates collaborative GitHub development and responsible use of AI assistance in a university web programming project.
