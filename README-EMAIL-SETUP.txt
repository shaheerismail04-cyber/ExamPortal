OFFICE EXAM PORTAL - EMAIL RESULT SETUP

WHAT THIS ADDS
- Before starting the exam, each student must enter a valid email address.
- After a student submits the exam, the server emails the same complete result
  (including wrong/unanswered question review) to both the teacher and the student:
  student name and ID, total/obtained marks, percentage, correct/wrong/unanswered
  counts, and each wrong or unanswered question with the student's answer and
  the correct answer.
- Email credentials stay on the server in .env; they are not put in browser JS.

IMPORTANT
This version must be run through Node.js. Do not open index.html directly with
file:// and do not host only the static files. Deploy the whole Node app on a
Node.js-capable host with HTTPS.

LOCAL SETUP
1. Install Node.js LTS.
2. Extract this ZIP.
3. Open a terminal in the extracted folder.
4. Run: npm install
5. Copy .env.example to a new file named .env
6. Edit .env:
   - SMTP_USER: your Gmail address
   - SMTP_PASS: a Google App Password (not your normal Gmail password)
   - RESULT_EMAIL: the teacher's Gmail address where exam results should be delivered
   - Students enter their own email address on the exam details screen
7. Run: npm start
8. Open http://localhost:3000

HOW TO CREATE A GOOGLE APP PASSWORD
1. Turn on 2-Step Verification on the Google account.
2. Open Google Account > Security > 2-Step Verification > App passwords.
3. Create an app password for this exam portal.
4. Paste the generated 16-character password into SMTP_PASS in .env.
Google may not show App passwords for some managed or protected accounts.

ONLINE HOSTING
Choose a Node.js hosting provider. Upload/deploy the entire project, set the
same environment variables in the host's Environment Variables settings, and
enable HTTPS. Never upload .env to a public repository or share it.

SECURITY / LIMITATIONS
- The current question bank and student login credentials are still client-side
  in app.js, as in the original static application. This email addition does not
  make the exam secure against a technically skilled student.
- The server currently trusts the score sent by the browser. For high-stakes
  exams, move question bank, answer key, authentication, timer validation and
  grading to the server/database before using this in a real examination.
- The email is sent when the browser successfully calls the server after submit.
  If the student's internet connection is lost at submission, the email may fail.
- Do not put your Gmail normal password in this project.
