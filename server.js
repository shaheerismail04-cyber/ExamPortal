
const express = require("express");
const nodemailer = require("nodemailer");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "200kb" }));
app.use(express.static(path.join(__dirname, "public")));

function requiredEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing ${name} in .env`);
  }
  return value;
}

app.post("/api/exam-result", async (req, res) => {
  try {
    const data = req.body || {};

    // Student data validation
    if (
      !data.studentName ||
      !data.studentId ||
      typeof data.obtainedMarks !== "number" ||
      typeof data.studentEmail !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.studentEmail.trim())
    ) {
      return res.status(400).json({
        error: "Invalid exam result payload."
      });
    }

    // Email configuration
    const host = requiredEnv("SMTP_HOST");
    const port = Number(process.env.SMTP_PORT || 465);
    const user = requiredEnv("SMTP_USER");
    const pass = requiredEnv("SMTP_PASS");
    const recipient = requiredEnv("RESULT_EMAIL");

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: {
        user,
        pass
      }
    });

    // Wrong and unanswered questions
    const review = Array.isArray(data.review)
      ? data.review
      : [];

    const reviewText = review.length
      ? review.map(item =>
          `Q${item.number} (${item.topic})
${item.question}
Student answer: ${item.selected}
Correct answer: ${item.correct}
Status: ${item.status}`
        ).join("\n\n")
      : "No wrong or unanswered questions.";

    // Complete result
    const text = [
      "OFFICE SKILLS EXAM RESULT",
      "",
      `Student name: ${data.studentName}`,
      `Student ID: ${data.studentId}`,
      `Student Email: ${data.studentEmail}`,
      `Total marks: ${data.totalMarks}`,
      `Obtained marks: ${data.obtainedMarks}`,
      `Percentage: ${data.percentage}%`,
      `Correct answers: ${data.correctCount}`,
      `Wrong answers: ${data.wrongCount}`,
      `Unanswered: ${data.unansweredCount}`,
      `Submission: ${data.reason || "Submitted"}`,
      "",
      "WRONG / UNANSWERED QUESTION REVIEW",
      reviewText
    ].join("\n");

    // Send email to teacher
    await transporter.sendMail({
      from: `"Office Exam Portal" <${user}>`,
      to: recipient,
      subject: `Exam Result - ${data.studentId} - ${data.studentName}`,
      text
    });

    // Send email to student
    await transporter.sendMail({
      from: `"Office Exam Portal" <${user}>`,
      to: data.studentEmail.trim(),
      subject: "Your Office Skills Exam Result",
      text
    });

    res.json({
      ok: true,
      emailedToStudent: true,
      emailedToTeacher: true
    });

  } catch (error) {
    console.error("Email send failed:", error.message);

    res.status(500).json({
      error: "Could not send result email."
    });
  }
});

app.listen(PORT, () => {
  console.log(`Office Exam Portal running at http://localhost:${PORT}`);
});
