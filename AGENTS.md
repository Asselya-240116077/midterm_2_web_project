
# AGENTS.md

## 1. Project Overview
Project Name: Dino Time Machine
Course: PED 379 — Web Programming
Assignment: Midterm 2 Project
University: SDU University
Dino Time Machine is an interactive educational web application
that helps users learn about dinosaurs, prehistoric periods,
fossils, and paleontology.

## 2. Technology Stack
- Semantic HTML5
- External CSS3
- Vanilla ES6+ JavaScript
- Node.js and Express for the backend
- Wikipedia REST API
- Groq AI API
- LocalStorage
- Git and GitHub
- Figma for interface design

## 3. General AI Instructions
- Follow the instructor's project requirements.
- Use simple and understandable student-level code.
- Do not introduce unnecessary complexity.
- Do not add frontend frameworks or unnecessary libraries.
- Preserve existing functionality when modifying code.
- Remove unnecessary blank lines and repeated code.
- Keep meaningful comments and descriptive variable names.
- Explain important changes so students can understand them.
- Do not claim that untested code has been tested.
- Ask for clarification when essential project information is missing.

## 4. HTML Guidelines
- Use semantic HTML5 elements.
- Keep a clear and consistent page structure.
- Preserve existing IDs and class names used by JavaScript.
- Provide descriptive alt attributes for meaningful images.
- Connect form labels to their corresponding controls.
- Use accessible buttons and navigation elements.
- Avoid inline JavaScript event handlers.

## 5. CSS Guidelines
- Keep styling in styles.css.
- Follow the approved Figma design.
- Preserve the existing colors, fonts, and visual identity.
- Use Flexbox and CSS Grid.
- Maintain responsive layouts for desktop, tablet, and mobile.
- Avoid unnecessary CSS duplication.
- Prevent horizontal overflow on mobile screens.
- Preserve accessible focus states.

## 6. JavaScript Guidelines
- Use vanilla ES6+ JavaScript for frontend functionality.
- Keep functions short, clear, and understandable.
- Use descriptive variable and function names.
- Prefer readable conditions and straightforward logic.
- Use addEventListener() for event handling.
- Use DOM manipulation for dynamic content.
- Preserve the existing module structure.
- Do not modify unrelated functionality.
- Check for syntax errors and runtime errors.

## 7. Dinosaur Explorer
- Preserve all 12 prehistoric creature cards.
- Maintain period and diet filters.
- Allow filters to work together.
- Display an empty state when no species match.
- Preserve the reset filters button.
- Display detailed information in modal windows.
- Distinguish dinosaurs from other prehistoric animals.

## 8. API Integration
- Use fetch() and async/await for API requests.
- Parse JSON responses correctly.
- Use try/catch for error handling.
- Provide visible loading, success, empty, and error states.
- Display retrieved information dynamically.
- Preserve Wikipedia source links.
- Never expose secret API keys in frontend code.

## 9. Dino AI Guidelines
- Use the Groq API through the backend.
- Keep API keys in environment variables.
- Validate questions before sending API requests.
- Support English, Russian, and Kazakh questions.
- Respond in the user's language.
- Focus on dinosaurs, fossils, and prehistoric life.
- Prefer accurate scientific information.
- Avoid invented facts and scientific terminology.
- Clearly communicate uncertainty.
- Display AI responses as plain text.
- Inform users that AI-generated information may contain errors.
- Do not send registration details to the AI service.

## 10. Time Machine
- Preserve the Triassic, Jurassic, and Cretaceous periods.
- Update period information dynamically.
- Display the appropriate image, climate, plants,
  geography, key events, and iconic species.
- Use scientifically reasonable educational information.

## 11. Virtual Museum
- Preserve all eight museum exhibits.
- Display exhibit cards dynamically.
- Maintain interactive modal windows.
- Include descriptions, discovery regions, and fossil facts.
- Preserve accessible image descriptions.

## 12. Quiz and Museum Ticket
- Preserve five questions with four answer options each.
- Display correct and incorrect answer feedback.
- Maintain the progress bar and score calculation.
- Award a free virtual museum ticket only when the user
  scores 5/5 on the first attempt.
- Allow unlimited quiz retakes.
- Do not award a new ticket for later perfect scores.
- Preserve previously earned tickets.
- Save quiz progress using LocalStorage.
- Allow users to download their virtual ticket as an SVG file.
- Make clear that the ticket is an educational virtual reward.

## 13. Client-Side Validation
- Use event.preventDefault() when submitting forms.
- Validate all required fields.
- Validate full names and email addresses.
- Validate selected age, favorite era, and favorite creature.
- Require agreement confirmation.
- Display clear custom error messages.
- Prevent invalid form submission.
- Display a success message for valid submissions.
- Maintain real-time validation.
- Use accessible validation attributes.
- Do not send registration data to an external server.

## 14. Security Guidelines
- Store secret API keys only in the local .env file.
- Keep .env and node_modules in .gitignore.
- Provide .env.example without real credentials.
- Never commit passwords, tokens, or API keys.
- Validate incoming backend requests.
- Display external API responses safely.
- Do not expose unnecessary server files.

## 15. GitHub Collaboration
- Use meaningful and incremental commits.
- Each student must make genuine contributions.
- Pull the latest changes before starting new work.
- Review changes before committing.
- Resolve merge conflicts carefully.
- Do not overwrite another student's work.
- Never fabricate commit history.

## 16. Team Responsibilities
### Asselya
- HTML structure
- Dinosaur Explorer filters
- Dino AI integration
- Backend configuration
- README and project setup documentation
### Arsen
- CSS styling
- Responsive design
- Figma design
- Dinosaur information
- Wikipedia API integration
- Time Machine functionality
### Nuraiym
- Virtual Museum
- Quiz and museum ticket
- Client-side form validation
- JavaScript module initialization
- AGENTS.md documentation
All students must understand the entire project and participate
in testing, documentation, design, and presentation preparation.

## 17. Testing Requirements
Before submitting the project, verify:
- Navigation and all interactive buttons.
- Dinosaur period and diet filters.
- Wikipedia API loading, success, empty, and error states.
- Dino AI responses and error handling.
- All three prehistoric periods.
- All eight museum exhibits.
- Quiz scoring and first-attempt ticket eligibility.
- Unlimited quiz retakes.
- LocalStorage persistence.
- SVG ticket download.
- Invalid and valid form submissions.
- Desktop, tablet, and mobile layouts.
- Browser console errors.
- API key security.

## 18. Source File Documentation
Every submitted HTML, CSS, and JavaScript source file
must begin with an appropriate comment containing:
- Student Names
- Student IDs
- Course: PED 379 — Web Programming
- Section
- Assignment: Midterm 2 Project
Use the correct comment syntax for each file type.

## 19. Responsible AI Usage
AI assistants must support learning, debugging, code review,
documentation, and development.
Students must:
- Review all AI-generated suggestions.
- Understand every submitted code section.
- Test generated and modified code.
- Make meaningful independent contributions.
- Be able to explain and modify the code during the defense.
- Accurately disclose AI assistance in README.md.
AI assistance must not replace student understanding
or independent problem-solving.

## 20. Final Submission
The final project must contain:
- Complete source code
- Public GitHub repository
- README.md
- AGENTS.md
- Exported Figma design reference
- Individual contribution information
- Detailed AI assistance disclosure
- Moodle ZIP archive matching the final GitHub version
Do not include .env, node_modules, or secret credentials
in the submission archive.
