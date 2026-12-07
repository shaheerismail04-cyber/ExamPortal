// 15 demo student accounts. Change IDs/passwords here if required.
const STUDENTS = [{"id": "STU001", "password": "Word@101"}, {"id": "STU002", "password": "Excel@202"}, {"id": "STU003", "password": "Power@303"}, {"id": "STU004", "password": "Office@404"}, {"id": "STU005", "password": "Skill@505"}, {"id": "STU006", "password": "Exam@606"}, {"id": "STU007", "password": "Learn@707"}, {"id": "STU008", "password": "Test@808"}, {"id": "STU009", "password": "Student@909"}, {"id": "STU010", "password": "Office@110"}, {"id": "STU011", "password": "Skill@211"}, {"id": "STU012", "password": "Exam@312"}, {"id": "STU013", "password": "Word@413"}, {"id": "STU014", "password": "Excel@514"}, {"id": "STU015", "password": "Power@615"}];
const QUESTION_BANK = [{"topic": "MS Office", "question": "What is Microsoft Office?", "options": ["A collection of productivity applications", "An operating system", "An antivirus program", "A web browser"], "correct": 0}, {"topic": "MS Office", "question": "Which company developed Microsoft Office?", "options": ["Apple", "Microsoft", "Google", "Adobe"], "correct": 1}, {"topic": "MS Office", "question": "Which of these is commonly included in Microsoft Office?", "options": ["Word", "Photoshop", "AutoCAD", "VLC Player"], "correct": 0}, {"topic": "MS Office", "question": "What is the main purpose of Microsoft Office?", "options": ["Create documents, spreadsheets and presentations", "Design computer hardware", "Manage internet connections", "Edit operating systems"], "correct": 0}, {"topic": "MS Word", "question": "What is Microsoft Word mainly used for?", "options": ["Creating and editing text documents", "Managing databases", "Creating spreadsheets", "Editing videos"], "correct": 0}, {"topic": "MS Word", "question": "What does the Quick Access Toolbar provide?", "options": ["Quick access to frequently used commands", "A list of installed fonts only", "Page margins", "Document word count only"], "correct": 0}, {"topic": "MS Word", "question": "What are tabs in the Word ribbon?", "options": ["Sections that organize related commands", "Individual letters", "Pages in a document", "Rows in a table"], "correct": 0}, {"topic": "MS Word", "question": "What is the Ribbon in MS Word?", "options": ["The command area containing tabs and groups", "The status bar at the bottom", "The document file name", "The page background"], "correct": 0}, {"topic": "MS Word", "question": "Which group on the Home tab contains Cut, Copy and Paste?", "options": ["Clipboard", "Font", "Styles", "Editing"], "correct": 0}, {"topic": "MS Word", "question": "Which shortcut copies selected text?", "options": ["Ctrl + X", "Ctrl + C", "Ctrl + V", "Ctrl + P"], "correct": 1}, {"topic": "MS Word", "question": "Which shortcut pastes copied content?", "options": ["Ctrl + V", "Ctrl + C", "Ctrl + Z", "Ctrl + B"], "correct": 0}, {"topic": "MS Word", "question": "Which shortcut cuts selected content?", "options": ["Ctrl + A", "Ctrl + X", "Ctrl + S", "Ctrl + U"], "correct": 1}, {"topic": "MS Word", "question": "Which Home tab group changes font size and text style?", "options": ["Font", "Paragraph", "Clipboard", "Editing"], "correct": 0}, {"topic": "MS Word", "question": "Which shortcut makes selected text bold?", "options": ["Ctrl + I", "Ctrl + U", "Ctrl + B", "Ctrl + L"], "correct": 2}, {"topic": "MS Word", "question": "Which shortcut italicizes selected text?", "options": ["Ctrl + I", "Ctrl + B", "Ctrl + E", "Ctrl + R"], "correct": 0}, {"topic": "MS Word", "question": "Which shortcut underlines selected text?", "options": ["Ctrl + U", "Ctrl + J", "Ctrl + K", "Ctrl + M"], "correct": 0}, {"topic": "MS Word", "question": "Which alignment places text evenly between the left and right margins?", "options": ["Left", "Center", "Right", "Justify"], "correct": 3}, {"topic": "MS Word", "question": "Which Home tab group contains bullets, numbering and line spacing?", "options": ["Paragraph", "Font", "Clipboard", "Add-ins"], "correct": 0}, {"topic": "MS Word", "question": "What does Format Painter do?", "options": ["Copies formatting from one place to another", "Deletes a paragraph", "Checks spelling", "Adds a page"], "correct": 0}, {"topic": "MS Word", "question": "Which command helps locate a word in a document?", "options": ["Find", "Replace All only", "Mailings", "Translate"], "correct": 0}, {"topic": "MS Word", "question": "Which command changes one word or phrase to another throughout a document?", "options": ["Replace", "Zoom", "Word Count", "New Window"], "correct": 0}, {"topic": "MS Word", "question": "What is the purpose of Styles in Word?", "options": ["Apply consistent formatting to text", "Insert formulas", "Protect a workbook", "Create slide transitions"], "correct": 0}, {"topic": "MS Word", "question": "Which tab is commonly used to insert pictures and tables?", "options": ["Insert", "Review", "View", "File"], "correct": 0}, {"topic": "MS Word", "question": "Which Insert tab command adds page numbers?", "options": ["Page Number", "Word Count", "Track Changes", "Margins"], "correct": 0}, {"topic": "MS Word", "question": "Which feature combines a document with a recipient list to create personalized letters?", "options": ["Mail Merge", "SmartArt", "WordArt", "AutoCorrect"], "correct": 0}, {"topic": "MS Word", "question": "Which tab contains themes and document formatting options?", "options": ["Design", "Review", "References", "View"], "correct": 0}, {"topic": "MS Word", "question": "Which tab contains margins, orientation and paper size?", "options": ["Layout", "Home", "Insert", "Review"], "correct": 0}, {"topic": "MS Word", "question": "Which page orientation is wider than it is tall?", "options": ["Portrait", "Landscape", "Square", "Book"], "correct": 1}, {"topic": "MS Word", "question": "Which tab contains spelling and Track Changes tools?", "options": ["Review", "Design", "Insert", "Layout"], "correct": 0}, {"topic": "MS Word", "question": "Which tab is used to change document zoom and display modes?", "options": ["View", "Home", "Mailings", "References"], "correct": 0}, {"topic": "MS Excel", "question": "What is Microsoft Excel mainly used for?", "options": ["Organizing data, calculations and analysis", "Creating long letters only", "Making video clips", "Drawing diagrams only"], "correct": 0}, {"topic": "MS Excel", "question": "What does a row represent in Excel?", "options": ["A horizontal line of cells", "A vertical line of cells", "A workbook", "A formula"], "correct": 0}, {"topic": "MS Excel", "question": "What does a column represent in Excel?", "options": ["A horizontal line", "A vertical line of cells", "A chart", "A worksheet tab"], "correct": 1}, {"topic": "MS Excel", "question": "What is a cell in Excel?", "options": ["The intersection of a row and column", "A complete workbook", "A chart title", "A ribbon tab"], "correct": 0}, {"topic": "MS Excel", "question": "What is the cell address at column C and row 5?", "options": ["5C", "C5", "C-5", "RowC"], "correct": 1}, {"topic": "MS Excel", "question": "What is the Formula Bar used for?", "options": ["View or edit the active cell's contents or formula", "Change worksheet color only", "Show page margins", "Insert a new workbook"], "correct": 0}, {"topic": "MS Excel", "question": "How many rows are available in a modern Excel worksheet?", "options": ["65,536", "1,048,576", "16,384", "100,000"], "correct": 1}, {"topic": "MS Excel", "question": "How many columns are available in a modern Excel worksheet?", "options": ["256", "1,048,576", "16,384", "1,000"], "correct": 2}, {"topic": "MS Excel", "question": "What is a workbook?", "options": ["An Excel file that can contain multiple worksheets", "One cell", "A formula only", "A printed page"], "correct": 0}, {"topic": "MS Excel", "question": "What is a worksheet?", "options": ["A single spreadsheet sheet made of rows and columns", "The whole Excel application", "A chart type", "A file extension"], "correct": 0}, {"topic": "MS Excel", "question": "How can you protect a worksheet from unwanted edits?", "options": ["Use Review > Protect Sheet", "Use Insert > Picture", "Use Data > Sort", "Use View > Zoom"], "correct": 0}, {"topic": "MS Excel", "question": "How can you protect the structure of a workbook?", "options": ["Use Review > Protect Workbook", "Use Home > Font", "Use Insert > Chart", "Use Formulas > Autosum"], "correct": 0}, {"topic": "MS Excel", "question": "What is a PivotTable used for?", "options": ["Summarizing and analyzing large data sets", "Changing font color", "Adding slide transitions", "Checking spelling"], "correct": 0}, {"topic": "MS Excel", "question": "Which shortcut commonly creates an Excel table from a selected range?", "options": ["Ctrl + T", "Ctrl + P", "Ctrl + H", "Ctrl + W"], "correct": 0}, {"topic": "MS Excel", "question": "Which shortcut inserts the SUM function in many Excel versions?", "options": ["Alt + =", "Ctrl + Shift + S", "Alt + F4", "Ctrl + D"], "correct": 0}, {"topic": "MS Excel", "question": "Which formula adds cells A1 through A5?", "options": ["=ADD(A1:A5)", "=SUM(A1:A5)", "=TOTAL(A1-A5)", "=PLUS(A1:A5)"], "correct": 1}, {"topic": "MS Excel", "question": "Which formula calculates the average of B2 to B6?", "options": ["=MEAN(B2:B6)", "=AVERAGE(B2:B6)", "=AVG(B2-B6)", "=SUM(B2:B6)"], "correct": 1}, {"topic": "MS Excel", "question": "Which formula returns the largest value in A1:A10?", "options": ["=MIN(A1:A10)", "=MAX(A1:A10)", "=HIGH(A1:A10)", "=LARGEALL(A1:A10)"], "correct": 1}, {"topic": "MS Excel", "question": "Which formula returns the smallest value in A1:A10?", "options": ["=MAX(A1:A10)", "=MIN(A1:A10)", "=LOW(A1:A10)", "=SMALLALL(A1:A10)"], "correct": 1}, {"topic": "MS Excel", "question": "Which formula raises A2 to the power of 3?", "options": ["=POWER(A2,3)", "=A2 POWER 3", "=POW(A2;3;4)", "=MULTIPLY(A2,3)"], "correct": 0}, {"topic": "MS Excel", "question": "What does COUNT count?", "options": ["Cells containing numbers", "All non-empty cells", "Blank cells only", "Cells containing text only"], "correct": 0}, {"topic": "MS Excel", "question": "What does COUNTA count?", "options": ["Only blank cells", "Non-empty cells", "Only numeric cells", "Only dates"], "correct": 1}, {"topic": "MS Excel", "question": "What does COUNTBLANK count?", "options": ["Cells containing zero", "Blank cells in a range", "Text cells", "Duplicate values"], "correct": 1}, {"topic": "MS Excel", "question": "Which formula counts cells in A1:A10 that equal 50?", "options": ["=COUNTIF(A1:A10,50)", "=COUNT(A1:A10=50)", "=IFCOUNT(A1:A10,50)", "=COUNTA(50)"], "correct": 0}, {"topic": "MS Excel", "question": "What is the purpose of the IF function?", "options": ["Test a condition and return one result if true and another if false", "Add all values", "Count blank cells", "Format a chart"], "correct": 0}, {"topic": "MS Excel", "question": "Which is the correct IF formula to show Pass when A1 is at least 50, otherwise Fail?", "options": ["=IF(A1>=50,\"Pass\",\"Fail\")", "=IF(A1,\"Pass\",\"Fail\",50)", "=IF(A1=>50;Pass;Fail)", "=PASSIF(A1>=50)"], "correct": 0}, {"topic": "MS Excel", "question": "What is the purpose of the IFS function?", "options": ["Test multiple conditions and return the result for the first TRUE condition", "Add multiple worksheets", "Protect multiple cells", "Count only blank cells"], "correct": 0}, {"topic": "MS Excel", "question": "Which formula returns Excellent for 80+, Good for 60+, otherwise Needs Improvement?", "options": ["=IFS(A1>=80,\"Excellent\",A1>=60,\"Good\",TRUE,\"Needs Improvement\")", "=IF(A1>=80,\"Excellent\",A1>=60,\"Good\")", "=IFS(A1,\"Excellent\",\"Good\",\"Needs Improvement\")", "=SUMIFS(A1)"], "correct": 0}, {"topic": "MS Excel", "question": "Which shortcut makes selected cell content bold?", "options": ["Ctrl + B", "Ctrl + I", "Ctrl + U", "Ctrl + E"], "correct": 0}, {"topic": "MS Excel", "question": "Which shortcut italicizes selected cell content?", "options": ["Ctrl + U", "Ctrl + I", "Ctrl + B", "Ctrl + T"], "correct": 1}, {"topic": "MS Excel", "question": "Which shortcut underlines selected cell content?", "options": ["Ctrl + U", "Ctrl + B", "Ctrl + 1", "Ctrl + R"], "correct": 0}, {"topic": "MS Excel", "question": "What is Conditional Formatting?", "options": ["Formatting cells automatically when rules are met", "Protecting a workbook with a password", "Creating a new worksheet", "Sorting sheets alphabetically"], "correct": 0}, {"topic": "MS Excel", "question": "Which Conditional Formatting rule highlights values greater than a chosen number?", "options": ["Greater Than", "Text that Contains", "Duplicate Values", "Date Occurring"], "correct": 0}, {"topic": "MS Excel", "question": "Which Conditional Formatting rule highlights values below a chosen number?", "options": ["Less Than", "Equal To", "Top 10 Items", "Data Bars"], "correct": 0}, {"topic": "MS Excel", "question": "Which rule highlights cells matching a specific value?", "options": ["Equal To", "Greater Than", "Color Scales", "Icon Sets"], "correct": 0}, {"topic": "MS Excel", "question": "Which Conditional Formatting option can highlight cells containing particular words?", "options": ["Text that Contains", "Date Occurring", "Above Average", "Data Bars"], "correct": 0}, {"topic": "MS Excel", "question": "Which Conditional Formatting option can highlight dates such as yesterday or next week?", "options": ["Date Occurring", "Text that Contains", "Equal To", "Duplicate Values"], "correct": 0}, {"topic": "MS Excel", "question": "Which is a common category of Conditional Formatting?", "options": ["Data Bars", "Slide Transitions", "Mail Merge", "Page Borders"], "correct": 0}, {"topic": "MS Excel", "question": "Which formula returns today's date?", "options": ["=NOWDATE()", "=TODAY()", "=DATEONLY()", "=CURRENTDATE()"], "correct": 1}, {"topic": "MS Excel", "question": "What does Short Date display?", "options": ["A compact date format", "A long month-name date format only", "The current time", "A currency amount"], "correct": 0}, {"topic": "MS Excel", "question": "What does Long Date commonly display?", "options": ["A date with the day and month written out", "Only month number", "Only year", "A time value"], "correct": 0}, {"topic": "MS Excel", "question": "Which number format is used to display monetary values?", "options": ["Currency", "General", "Text", "Fraction"], "correct": 0}, {"topic": "MS Excel", "question": "If marks obtained are in B2 and total marks in C2, which formula calculates percentage?", "options": ["=B2/C2*100", "=B2+C2*100", "=C2/B2", "=B2-C2"], "correct": 0}, {"topic": "MS Excel", "question": "Which formula adds 10% GST to an amount in A1?", "options": ["=A1*1.10", "=A1*10", "=A1+0.10", "=A1/10"], "correct": 0}, {"topic": "MS Excel", "question": "Which tab contains Sort and Filter commands?", "options": ["Data", "Insert", "Review", "View"], "correct": 0}, {"topic": "MS Excel", "question": "Which tab contains page orientation and print area settings?", "options": ["Page Layout", "Home", "Formulas", "Review"], "correct": 0}, {"topic": "MS Excel", "question": "Which tab includes Protect Sheet and comments/notes review tools?", "options": ["Review", "Insert", "Data", "View"], "correct": 0}, {"topic": "MS Excel", "question": "Which tab contains Freeze Panes and Zoom commands?", "options": ["View", "Formulas", "Home", "Page Layout"], "correct": 0}, {"topic": "MS PowerPoint", "question": "What is Microsoft PowerPoint mainly used for?", "options": ["Creating slide-based presentations", "Managing spreadsheet calculations", "Writing code", "Managing email accounts"], "correct": 0}, {"topic": "MS PowerPoint", "question": "Which shortcut inserts a new slide in PowerPoint?", "options": ["Ctrl + M", "Ctrl + N", "Ctrl + Shift + S", "Alt + F4"], "correct": 0}, {"topic": "MS PowerPoint", "question": "Which shortcut opens a new PowerPoint presentation window?", "options": ["Ctrl + N", "Ctrl + M", "Ctrl + P", "Ctrl + E"], "correct": 0}, {"topic": "MS PowerPoint", "question": "What is a slide layout?", "options": ["Arrangement of placeholders for content on a slide", "A sound effect", "A file password", "A transition duration"], "correct": 0}, {"topic": "MS PowerPoint", "question": "What does the Reset command do to a slide?", "options": ["Restores its placeholders to the layout's default positions and formatting", "Deletes the whole presentation", "Starts the slide show", "Adds a new theme"], "correct": 0}, {"topic": "MS PowerPoint", "question": "What is a section used for in PowerPoint?", "options": ["Organizing slides into named groups", "Adding formulas", "Checking spelling only", "Changing file type"], "correct": 0}, {"topic": "MS PowerPoint", "question": "What is a theme in PowerPoint?", "options": ["A coordinated set of colors, fonts and effects", "A single animation", "A sound file", "A slide number"], "correct": 0}, {"topic": "MS PowerPoint", "question": "Why are themes used?", "options": ["To give slides a consistent professional appearance", "To calculate totals", "To send email", "To protect a database"], "correct": 0}, {"topic": "MS PowerPoint", "question": "What is a transition?", "options": ["The visual effect when moving from one slide to another", "An effect applied to a spreadsheet cell", "A spelling tool", "A slide layout"], "correct": 0}, {"topic": "MS PowerPoint", "question": "What does transition Sound control?", "options": ["Audio played during a slide transition", "Background music in every video", "Microphone volume during recording only", "Speaker notes"], "correct": 0}, {"topic": "MS PowerPoint", "question": "What does Duration control in the Transitions tab?", "options": ["How long the transition effect takes", "How long a slide remains hidden", "The length of a presentation file name", "The number of slides"], "correct": 0}, {"topic": "MS PowerPoint", "question": "What does Apply to All do in the Transitions tab?", "options": ["Applies the selected transition settings to all slides", "Deletes all transitions", "Copies all slides", "Starts recording"], "correct": 0}, {"topic": "MS PowerPoint", "question": "What does the After option control in slide timing?", "options": ["Automatically advances after the specified time", "Plays an animation after clicking", "Adds a delay to audio recording", "Moves to the previous slide"], "correct": 0}, {"topic": "MS PowerPoint", "question": "What is an animation in PowerPoint?", "options": ["An effect applied to text or objects on a slide", "An effect between two slides only", "A page margin", "A chart formula"], "correct": 0}, {"topic": "MS PowerPoint", "question": "Why are animations used?", "options": ["To control how objects appear, move or disappear", "To change slide size only", "To protect a presentation", "To insert page numbers"], "correct": 0}, {"topic": "MS PowerPoint", "question": "Which is an example of an animation effect category?", "options": ["Entrance", "Landscape", "Currency", "Clipboard"], "correct": 0}, {"topic": "MS PowerPoint", "question": "What does animation Duration control?", "options": ["How long the animation takes", "How long the whole presentation is", "How many slides are printed", "The delay before opening PowerPoint"], "correct": 0}, {"topic": "MS PowerPoint", "question": "What does animation Delay control?", "options": ["Waiting time before an animation starts", "The speed of internet connection", "Slide dimensions", "The time to save a file"], "correct": 0}, {"topic": "MS PowerPoint", "question": "Which tab is used to start and configure a slide show?", "options": ["Slide Show", "Home", "Design", "Insert"], "correct": 0}, {"topic": "MS PowerPoint", "question": "Which key starts a slide show from the beginning?", "options": ["F5", "F7", "F2", "F12"], "correct": 0}, {"topic": "MS PowerPoint", "question": "Which tab provides tools to record a presentation?", "options": ["Record", "Data", "Formulas", "Mailings"], "correct": 0}, {"topic": "MS PowerPoint", "question": "Which tab contains spelling and comments/review tools?", "options": ["Review", "Transitions", "Design", "Slide Show"], "correct": 0}, {"topic": "MS PowerPoint", "question": "Which tab contains Normal, Slide Sorter and Notes Page views?", "options": ["View", "Home", "Insert", "Animations"], "correct": 0}, {"topic": "MS PowerPoint", "question": "Which view is useful for rearranging slides quickly?", "options": ["Slide Sorter", "Reading View", "Notes Page", "Presenter View"], "correct": 0}, {"topic": "MS PowerPoint", "question": "Which tab is used to choose presentation themes?", "options": ["Design", "Review", "Record", "Slide Show"], "correct": 0}, {"topic": "MS PowerPoint", "question": "Which tab is used to add pictures, shapes and charts?", "options": ["Insert", "Transitions", "View", "Review"], "correct": 0}];
const EXAM_LENGTH = 50;
const DURATION_SECONDS = 30 * 60;
const $ = id => document.getElementById(id);
const views = ["loginView","nameView","examView","resultView"];
const show = id => views.forEach(v => $(v).classList.toggle("hidden", v !== id));
let student = null, studentName = "", studentEmail = "", paper = [], answers = {}, index = 0, remaining = DURATION_SECONDS, interval = null, submitted = false;
let examActive = false, violationCount = 0, lastViolationAt = 0;

function hashSeed(str) { let h=2166136261; for (let i=0;i<str.length;i++) { h ^= str.charCodeAt(i); h = Math.imul(h,16777619); } return h >>> 0; }
function seededRandom(seed) { let x=seed||1; return () => { x += 0x6D2B79F5; let t=x; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; }; }
function shuffled(arr, rand=Math.random) { const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
function makePaper(studentId) {
  // A shared shuffled bank plus a student-specific 50-question window guarantees different papers.
  const bankOrder = shuffled(QUESTION_BANK, seededRandom(20261207));
  const studentNumber = STUDENTS.findIndex(s=>s.id===studentId);
  const start = (studentNumber * 4) % (bankOrder.length - EXAM_LENGTH + 1);
  const selected = bankOrder.slice(start, start + EXAM_LENGTH);
  const rand = seededRandom(hashSeed(studentId + "-options"));
  return shuffled(selected, rand).map(q => {
    const opts = q.options.map((text, originalIndex)=>({text, correct: originalIndex===q.correct}));
    const mixed = shuffled(opts, rand);
    return {topic:q.topic, question:q.question, options:mixed.map(x=>x.text), correct:mixed.findIndex(x=>x.correct)};
  });
}
$("loginForm").addEventListener("submit", e=>{
  e.preventDefault(); $("loginError").textContent="";
  const id=$("studentId").value.trim().toUpperCase(), password=$("studentPassword").value;
  student=STUDENTS.find(s=>s.id===id && s.password===password);
  if(!student){ $("loginError").textContent="Incorrect Student ID or password."; return; }
  show("nameView");
});
$("nameForm").addEventListener("submit", e=>{
  e.preventDefault();
  studentName=$("fullName").value.trim();
  studentEmail=$("studentEmail").value.trim();
  if(studentName.length<2 || !$("studentEmail").checkValidity()) {
    $("studentEmail").reportValidity();
    return;
  }
  // Fullscreen request is made directly from the Start exam button's user gesture.
  const fullscreenRequest = document.documentElement.requestFullscreen
    ? document.documentElement.requestFullscreen().catch(()=>{}) : Promise.resolve();
  paper=makePaper(student.id); answers={}; index=0; remaining=DURATION_SECONDS; submitted=false;
  examActive=true; violationCount=0; lastViolationAt=0;
  $("violationOverlay").classList.add("hidden");
  $("studentHeading").textContent=studentName; $("studentSub").textContent="Student ID: "+student.id+" · 50 questions";
  show("examView"); render(); tick(); clearInterval(interval);
  interval=setInterval(()=>{ if(remaining>0)remaining--; tick(); if(remaining<=0)finish("Time is over. Your exam was submitted automatically."); },1000);
  fullscreenRequest.then(()=>{});
});
function tick(){const m=Math.floor(remaining/60),s=remaining%60;$("timer").textContent=String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");$("timer").classList.toggle("urgent",remaining<=300);}
function render(){
  const q=paper[index]; $("questionCount").textContent=`Question ${index+1} of ${paper.length}`; $("topic").textContent=q.topic; $("questionText").textContent=q.question; $("options").innerHTML="";
  q.options.forEach((opt,i)=>{const label=document.createElement("label");label.className="option"+(answers[index]===i?" selected":"");const radio=document.createElement("input");radio.type="radio";radio.name="answer";radio.checked=answers[index]===i;radio.addEventListener("change",()=>{answers[index]=i;render();});const span=document.createElement("span");span.textContent=opt;label.append(radio,span);$("options").append(label);});
  $("prevBtn").disabled=index===0;$("nextBtn").textContent=index===paper.length-1?"Last question":"Next question";$("answeredCount").textContent=Object.keys(answers).length+" of 50 answered";renderNav();
}
function renderNav(){const nav=$("questionNav");nav.innerHTML="";paper.forEach((q,i)=>{const b=document.createElement("button");b.textContent=i+1;b.className=(answers[i]!==undefined?"answered ":"")+(i===index?"current":"");b.addEventListener("click",()=>{index=i;render();});nav.append(b);});}
$("prevBtn").addEventListener("click",()=>{if(index>0){index--;render();}});
$("nextBtn").addEventListener("click",()=>{if(index<paper.length-1){index++;render();}else alert("You are on the last question. Submit when ready.");});
$("submitBtn").addEventListener("click",()=>{const missing=EXAM_LENGTH-Object.keys(answers).length;if(confirm(missing?`${missing} questions are unanswered. Submit anyway?`:"Are you sure you want to submit?"))finish("Your exam has been submitted.");});
function finish(reason){
  if(submitted)return;
  submitted=true; examActive=false; clearInterval(interval);
  $("violationOverlay").classList.add("hidden");
  let score=0; paper.forEach((q,i)=>{if(answers[i]===q.correct)score++;});
  $("resultStudent").textContent=studentName+" · "+student.id;
  $("score").textContent=score+" / "+EXAM_LENGTH;
  $("percentage").textContent=Math.round(score/EXAM_LENGTH*100)+"%";
  $("submitReason").textContent=reason;
  renderAnswerReview();
  show("resultView");
  if(document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(()=>{});
  sendResultEmail(reason);
}

async function sendResultEmail(reason){
  const score = paper.reduce((total,q,i)=>total+(answers[i]===q.correct?1:0),0);
  const wrongAnswers = paper.map((q,i)=>({
    number:i+1,
    topic:q.topic,
    question:q.question,
    selected:answers[i]===undefined ? "Not answered" : q.options[answers[i]],
    correct:q.options[q.correct],
    status:answers[i]===undefined ? "Unanswered" : "Wrong"
  })).filter(item=>item.status!=="");
  const mistakes = wrongAnswers.filter(item=>item.status!=="");
  const payload = {
    studentName,
    studentId:student.id,
    totalMarks:EXAM_LENGTH,
    obtainedMarks:score,
    percentage:Math.round(score/EXAM_LENGTH*100),
    correctCount:score,
    wrongCount:paper.filter((q,i)=>answers[i]!==undefined && answers[i]!==q.correct).length,
    unansweredCount:paper.filter((q,i)=>answers[i]===undefined).length,
    reason,
    review:mistakes
  };
  try{
    const response=await fetch("/api/exam-result",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(payload)
    });
    if(!response.ok)throw new Error("Email service is not configured or the server could not send the email.");
    $("emailNotice").textContent="Your result has been emailed to you and the teacher.";
  }catch(error){
    $("emailNotice").textContent="Exam submitted. Email notification could not be sent; please inform the teacher.";
    console.error("Result email error:",error);
  }
}

function renderAnswerReview(){
  const list=$("wrongAnswersList");
  list.innerHTML="";
  const mistakes=[];
  paper.forEach((q,i)=>{
    const selected=answers[i];
    if(selected===q.correct)return;
    mistakes.push({q,index:i,selected});
  });

  const section=$("answerReview");
  section.classList.toggle("hidden",mistakes.length===0);
  if(mistakes.length===0){
    list.textContent="Excellent! You answered every question correctly.";
    return;
  }

  mistakes.forEach(({q,index,selected})=>{
    const card=document.createElement("article");
    card.className="review-item";

    const heading=document.createElement("div");
    heading.className="review-question";
    heading.textContent=`Question ${index+1} · ${q.topic}: ${q.question}`;

    const yourAnswer=document.createElement("p");
    yourAnswer.className="your-answer";
    const yourLabel=document.createElement("strong");
    yourLabel.textContent="Your answer: ";
    yourAnswer.append(yourLabel,document.createTextNode(
      selected===undefined ? "Not answered" : q.options[selected]
    ));

    const correctAnswer=document.createElement("p");
    correctAnswer.className="correct-answer";
    const correctLabel=document.createElement("strong");
    correctLabel.textContent="Correct answer: ";
    correctAnswer.append(correctLabel,document.createTextNode(q.options[q.correct]));

    card.append(heading,yourAnswer,correctAnswer);
    list.append(card);
  });
}
function registerViolation(source){
  if(!examActive || submitted)return;
  const now=Date.now();
  // Ignore duplicate browser events generated by one switch/exit.
  if(now-lastViolationAt<1200)return;
  lastViolationAt=now; violationCount++;
  if(violationCount===1){
    $("violationTitle").textContent="First security warning";
    $("violationMessage").textContent=`${source} detected. This is your first violation. A second tab/window switch or full-screen exit will automatically submit your exam.`;
    $("violationOverlay").classList.remove("hidden");
  }else finish(`Exam automatically submitted because a second security violation was detected (${source}).`);
}
document.addEventListener("visibilitychange",()=>{if(examActive && document.visibilityState==="hidden")registerViolation("Tab or browser switch");});
document.addEventListener("fullscreenchange",()=>{if(examActive && !document.fullscreenElement)registerViolation("Full-screen exit");});
window.addEventListener("blur",()=>{if(examActive)registerViolation("Window switch or browser minimization");});
// Disable common clipboard/context-menu actions during the exam.
document.addEventListener("contextmenu",e=>{if(examActive)e.preventDefault();});
["copy","cut","paste"].forEach(type=>document.addEventListener(type,e=>{if(examActive)e.preventDefault();}));
document.addEventListener("keydown",e=>{
  if(!examActive)return;
  const key=e.key.toLowerCase();
  if((e.ctrlKey||e.metaKey) && ["c","x","v","a","t","n","w","u","s","p"].includes(key))e.preventDefault();
  if(e.key==="F12" || (e.ctrlKey && e.shiftKey && ["i","j","c"].includes(key)))e.preventDefault();
});
$("returnExamBtn").addEventListener("click",()=>{
  $("violationOverlay").classList.add("hidden");
  if(!document.fullscreenElement && document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});
});
$("backBtn").addEventListener("click",()=>{clearInterval(interval);examActive=false;violationCount=0;$("loginForm").reset();$("nameForm").reset();$("loginError").textContent="";student=null;studentName="";studentEmail="";show("loginView");});
