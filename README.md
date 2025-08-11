Topic: ReactTS
Submission Date: 11  August 2025
Time: 09:00
Title: Task 3 - ReactTS Job Application Tracker
Objective
The objective of this task is to assess your understanding of React navigation, routing, URL queries and URL parameters, while testing your research skills when it comes to finding out ways to use new technology.
This is the third official task for React based on Lesson 3.
Scenario: You are tasked with building a simple (MVP) of a web application that allows job applicants to track the number of jobs they’ve applied for, which will help them assess how many applications are successful, pending and rejected. (You can extend the app in your free time to add more functionality such as an actual database, as this is only a mock application).
REQUIREMENTS
Interface
Create a user-friendly interface that is intuitive and easy to use
The interface should be responsive to different screens
Interface should make use of aesthetically pleasing color combinations
The interface should have a good layout that is easy to navigate
Pages:
Six Pages: Login, Registration, Home, landing, more details page (job page), 404 page
Login Page: Users can log in with their credentials.
Registration Page: New users can register with the following details:
Username
Password
Home Page: Display Jobs you applied for
Landing Page: Displays details about the purpose of the web application. You can be creative in terms of the other details to include
Job Page: This page can be used to display more details about the job and the company, such as address, contact details, duties, requirements, and any data applicants could find relevant to know about the company for interview purposes. You can use your creativity to see what details you want users to optionally add, bear in mind to include all necessary inputs.
404 page: Catch all non-existent paths
Functionality:
Add Function: Users can add new jobs to the Job Application Tracker with the following details:
Company name
Role
Status(Applied, Interviewed, Rejected)
Date applied
Extra details about the company and the job such as job duties, requirements, etc
Delete Function: Users can delete existing Jobs from the job-application-tracker.
Update Function: Users can edit existing jobs on the job-application tracker.
Search Function: Users can search for items by company or role. The searched item should reflect on the URL bar
Status colors: use colours to represent status (e.g., Red for Rejected, Yellow for Applied, Green for Interviewed).
Filter function: Users can filter the jobs according to job status. The filter should reflect on the URL bar
Sort function: Users can sort by date. Descending and ascending. This should reflect on the URL bar
General Requirements:
Implement CRUD (Create, Read, Update, Delete) operations for  jobs you applied for.
Use JSON Server to store user information and jobs you applied for.
Ensure the application is responsive and user-friendly.
Use proper validation for input fields to prevent errors.
Implement user authentication and authorization to protect user data.
Make sure to use queries, parameters in your application. Allowing users to interact with the application from the URL bar
Make your components dynamic
Use protected routing routing
Persistence
Make use of localStorage to store the link details
Concepts the task covers
Arrays and array methods
Objects and object methods
LocalStorage
React components
React state
React props
React hooks
JSON object and its methods
Web page responsiveness
Instructions:
Come up with your own design for the problem statement
Make use of reusable components wherever applicable
In terms of CSS the portal should be as responsive as possible, meaning it should be fully accessible on all platforms, whether desktop, laptop or mobile devices. All this without distorting the inputs you will have on the screen.
The main point of data storage will be JSON server, which will allow you to add, update and delete from it.
Third party libraries for styling and responsiveness are allowed.
npmnpm
json-server
[![Node.js CI](https://github.com/typicode/json-server/actions/workflows/node.js.yml/badge.svg)](https://github.com/typicode/json-server/actions/workflows/node.js.yml). Latest version: 1.0.0-beta.3, last published: 10 months ago. Start using json-server in your project by running npm i json-server. There are 391 other projects in the npm registry using json-server.