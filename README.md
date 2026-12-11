# Scholarship Application Tracker

A simple, browser-based tool for organising scholarship opportunities, application deadlines, funding information and application progress.

## Live Demo

https://emaan-code.github.io/Scholarship-tracker/

## Overview

The Scholarship Application Tracker lets you save scholarship details in one place and review them using search, filters and sorting. It is a beginner-level front-end project built with HTML, CSS and JavaScript.

## Features

- **Add opportunities:** Save a scholarship's name, country, university, programme, deadline, funding coverage, status, official link and notes.
- **Edit opportunities:** Update the details of a saved scholarship.
- **Delete opportunities:** Remove an opportunity after confirming the action.
- **Search:** Search saved opportunities by scholarship name, country, university, programme, funding, status or notes.
- **Filter:** Show opportunities by application status.
- **Sort:** Arrange opportunities by nearest deadline, date added or name.
- **Overview counts:** Display the total number of opportunities, upcoming deadlines and applications submitted or otherwise closed.
- **Deadline indicators:** Show whether a deadline is overdue, due today or approaching, including the number of days remaining.
- **Browser storage:** Save opportunities in the browser using localStorage, so they remain available after a page refresh in the same browser.

## Technologies Used

- **HTML5** — page structure, form fields and content.
- **CSS3** — layout, colours, spacing, responsive styling and interactive states.
- **JavaScript** — form handling, adding and editing records, search, filtering, sorting, deadline calculations and browser storage.
- **Browser APIs** — DOM methods, localStorage, Date, FormData and Intl.DateTimeFormat.

## Project Structure

Keep the three project files in the same folder:

```
scholarship-application-tracker/
├── index.html
├── style.css
└── script.js
```

## How to Run the Project

1. Create a folder for the project.
2. Place `index.html` and `style.css` inside that folder.
3. Save the JavaScript code as `script.js` in the same folder.
4. If you downloaded `script.txt`, rename it to `script.js`.
5. Open `index.html` in a web browser.
6. Alternatively, open the folder in Visual Studio Code and use the Live Server extension to preview the page while developing.

No package installation, build process or server-side setup is required for the current version.

## How Data Is Stored

The tracker uses the browser's localStorage to save scholarship records on the device and browser where they were entered. Records remain after refreshing or reopening the page in the same browser.

Records are not automatically uploaded to an online database.

Records do not synchronise between different devices or browsers.

Clearing the browser's site data may delete saved records.

This project is intended for personal organisation. Do not enter passport numbers, identity-document details, passwords, financial account information or other sensitive personal data.

## Notes and Limitations

- Scholarship deadlines and funding information must be checked against the official scholarship or university website.
- The tracker does not automatically fetch scholarship information or send deadline reminders.
- The deadline summary is based on the dates and statuses entered by the user.
- The tracker is a front-end project; it does not include user accounts, cloud storage or a remote database.

## Future Improvements

Possible improvements for later versions include:

- Exporting and importing saved opportunities.
- Adding a checklist for required application documents.
- Adding reminders within the website.
- Adding more detailed funding categories.
- Improving keyboard accessibility and form feedback.

These are ideas for future development, not features included in the current version.

## Author

Emaan Waheed

A beginner front-end development project created for learning and portfolio development.
