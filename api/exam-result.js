
const nodemailer = require("nodemailer");

module.exports = async (req, res) => {
    // Only POST requests allowed
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }

    try {
        const data = req.body || {};

        // Validate required data
        if (
            !data.studentName ||
            !data.studentId ||
            typeof data.obtainedMarks !== "number" ||
            !data.studentEmail ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.studentEmail.trim())
        ) {
            return res.status(400).json({
                error: "Invalid exam result data."
            });
        }

        // Read environment variables
        const host = process.env.SMTP_HOST;
        const port = Number(process.env.SMTP_PORT || 465);
        const user = process.env.SMTP_USER;
        const pass = process.env.SMTP_PASS;
        const teacherEmail = process.env.RESULT_EMAIL;

        if (!host || !user || !pass || !teacherEmail) {
            throw new Error("SMTP environment variables are missing.");
        }

        // Create email transporter
        const transporter = nodemailer.createTransport({
            host: host,
            port: port,
            secure: port === 465,
            auth: {
                user: user,
                pass: pass
            }
        });

        // Prepare question review
        const review = Array.isArray(data.review) ? data.review : [];

        const reviewText = review.length
            ? review.map(item => `
Question ${item.number || ""}
Topic: ${item.topic || ""}
${item.question || ""}
Student Answer: ${item.selected || "Not answered"}
Correct Answer: ${item.correct || ""}
Status: ${item.status || ""}
`).join("\n")
            : "No question review available.";

        // Prepare complete result
        const resultText = `
OFFICE SKILLS EXAM RESULT

Student Name: ${data.studentName}
Student ID: ${data.studentId}
Student Email: ${data.studentEmail}

Total Marks: ${data.totalMarks ?? ""}
Obtained Marks: ${data.obtainedMarks}
Percentage: ${data.percentage ?? ""}%

Correct Answers: ${data.correctCount ?? ""}
Wrong Answers: ${data.wrongCount ?? ""}
Unanswered: ${data.unansweredCount ?? ""}

Submission Reason: ${data.reason || "Submitted"}

QUESTION REVIEW
${reviewText}
`;

        // Send result to teacher
        await transporter.sendMail({
            from: `"Office Exam Portal" <${user}>`,
            to: teacherEmail,
            subject: `Exam Result - ${data.studentName} (${data.studentId})`,
            text: resultText
        });

        // Send result to student
        await transporter.sendMail({
            from: `"Office Exam Portal" <${user}>`,
            to: data.studentEmail.trim(),
            subject: "Your Office Skills Exam Result",
            text: resultText
        });

        return res.status(200).json({
            success: true,
            message: "Result emails sent successfully."
        });

    } catch (error) {
        console.error("Email Error:", error);

        return res.status(500).json({
            success: false,
            error: "Email could not be sent. Check Vercel Function Logs."
        });
    }
};
