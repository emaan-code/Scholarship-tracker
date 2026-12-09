Scholarship Application Tracker
A beginner-friendly web application for organising scholarship opportunities, application deadlines, funding details and application progress.
Features
Add scholarship opportunities with country, university, programme, deadline, funding coverage, status, official link and notes.
Edit saved opportunities.
Delete opportunities after a confirmation prompt.
Search saved opportunities by scholarship name, country, university, programme, funding type, status or notes.
Filter opportunities by application status.
Sort by nearest deadline, date added or scholarship name.
Display summary counts for total opportunities, upcoming deadlines and submitted/closed applications.
Show deadline indicators, including overdue, due today and days remaining.
Save data in the browser with localStorage, so it remains after a page refresh on the same browser and device.
Use responsive styling for desktop and mobile screens.
Project files
Keep these files together in one folder:
scholarship-tracker/
├── index.html
├── style.css
├── script.js
└── README.md
The HTML file links to style.css in the document head and loads script.js near the end of the body.
Run the project
Download or clone the project folder.
Make sure index.html, style.css and script.js are in the same folder.
Open index.html in a web browser. You can also use the Live Server extension in Visual Studio Code.
Add a scholarship using the form. Saved entries will appear under My opportunities.
No package installation, build tool or server is required for the current version.
How data is stored
The application stores opportunity records in the browser's localStorage under the key scholarshipTrackerOpportunities.
This means:
Data remains available after refreshing the page in the same browser profile.
Data is not automatically synchronised between devices or browsers.
Clearing the browser's site data may delete saved opportunities.
The application does not send information to a server.
Do not enter passport numbers, identity-document details, passwords, financial account information or other sensitive personal data.
Important note about scholarship information
This is a personal planning tool, not an official scholarship database. Scholarship deadlines, eligibility requirements and funding coverage can change. Always verify information using the official scholarship or university website before applying.
Technologies
HTML5
CSS3
JavaScript (vanilla JavaScript)
Browser localStorage API
Current scope and possible future improvements
The current version is designed as a small, client-side beginner project. Possible future improvements include exporting and importing a backup, adding document checklists, and improving accessibility and form validation. These are not included unless implemented in the project.