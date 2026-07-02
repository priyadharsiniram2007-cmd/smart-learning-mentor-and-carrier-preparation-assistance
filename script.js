const qualificationInput = document.getElementById('qualification');
const interestInput = document.getElementById('interest');
const paceInput = document.getElementById('pace');
const learningStyleInput = document.getElementById('learningStyle');
const hoursInput = document.getElementById('hours');
const careerGoalInput = document.getElementById('careerGoal');
const strongSkillInput = document.getElementById('strongSkill');
const assessmentForm = document.getElementById('assessmentForm');
const quizForm = document.getElementById('quizForm');
const quizResult = document.getElementById('quizResult');
const quizNextButton = document.getElementById('quizNextButton');
const careerOverview = document.getElementById('careerOverview');
const resultSummary = document.getElementById('resultSummary');
const courseList = document.getElementById('courseList');
const trainingList = document.getElementById('trainingList');
const researchList = document.getElementById('researchList');
const testList = document.getElementById('testList');
const resumeList = document.getElementById('resumeList');
const careerPathScore = document.getElementById('careerPathScore');
const chatForm = document.getElementById('chatForm');
const chatWindow = document.getElementById('chatWindow');
const chatInput = document.getElementById('chatInput');
const sendMessage = document.getElementById('sendMessage');
const pageAssessment = document.getElementById('pageAssessment');
const pageQuiz = document.getElementById('pageQuiz');
const pageResults = document.getElementById('pageResults');
let savedAssessment = null;
let savedQuiz = null;

const courseDatabase = {
  'High School': {
    'Information Technology': [
      { title: 'Basic Computer Skills', difficulty: 'easy', description: 'Start with UI, email, internet and office applications.' },
      { title: 'Introduction to Coding', difficulty: 'easy', description: 'Learn simple logic and programming basics with block or scratch-like lessons.' },
      { title: 'Web Development Basics', difficulty: 'moderate', description: 'HTML, CSS, and simple website building for practical skills.' },
    ],
    Business: [
      { title: 'Business Communication', difficulty: 'easy', description: 'Improve writing and speaking for jobs and internships.' },
      { title: 'Basic Entrepreneurship', difficulty: 'moderate', description: 'Learn how small business planning works and simple marketing ideas.' },
      { title: 'Marketing Fundamentals', difficulty: 'moderate', description: 'Understand the basics of selling products and services.' },
    ],
    Design: [
      { title: 'Graphic Design Fundamentals', difficulty: 'easy', description: 'Use simple tools to create visuals, logos, and social media posts.' },
      { title: 'UI/UX Basics', difficulty: 'moderate', description: 'Understand user experience and page layout design.' },
      { title: 'Design Thinking', difficulty: 'moderate', description: 'Learn how to solve problems with design methods.' },
    ],
    Science: [
      { title: 'Basic Science Concepts', difficulty: 'easy', description: 'Strengthen your core science knowledge with interactive lessons.' },
      { title: 'Data Science Introduction', difficulty: 'moderate', description: 'Simple explanation of data, charts, and how to use numbers.' },
      { title: 'Environmental Awareness', difficulty: 'moderate', description: 'Learn about sustainability and the environment.' },
    ],
    Teaching: [
      { title: 'Foundations of Teaching', difficulty: 'easy', description: 'Learn how to explain ideas clearly and support learners.' },
      { title: 'Educational Activities', difficulty: 'moderate', description: 'Create study sessions and simple classroom games.' },
      { title: 'Learning Assessment Tools', difficulty: 'moderate', description: 'Measure student progress with simple tools.' },
    ],
  },
  Diploma: {
    Information Technology: [
      { title: 'Office Productivity', difficulty: 'easy', description: 'Use spreadsheets and presentations efficiently.' },
      { title: 'Programming Fundamentals', difficulty: 'moderate', description: 'Learn JavaScript logic and practice with small programs.' },
      { title: 'Database Essentials', difficulty: 'moderate', description: 'Understand easy database concepts and records.' },
    ],
    Business: [
      { title: 'Accounting Basics', difficulty: 'easy', description: 'Manage simple financial records and budgets.' },
      { title: 'Digital Marketing', difficulty: 'moderate', description: 'Apply social media and online promotion for small businesses.' },
      { title: 'Customer Service Skills', difficulty: 'easy', description: 'Learn how to help customers and solve simple problems.' },
    ],
    Design: [
      { title: 'Advanced Graphic Design', difficulty: 'moderate', description: 'Design branding, posters, and marketing visuals.' },
      { title: 'Multimedia Design', difficulty: 'moderate', description: 'Create video and motion graphics for digital content.' },
      { title: 'Portfolio Building', difficulty: 'easy', description: 'Collect design work and present it professionally.' },
    ],
    Science: [
      { title: 'Laboratory Technology', difficulty: 'moderate', description: 'Learn practical lab testing and sample handling.' },
      { title: 'Applied Mathematics', difficulty: 'moderate', description: 'Use maths in engineering, measurements, and analysis.' },
      { title: 'Quality Control Basics', difficulty: 'easy', description: 'Understand safety and accuracy in laboratory work.' },
    ],
    Teaching: [
      { title: 'Classroom Management', difficulty: 'easy', description: 'Learn how to guide and support school learners.' },
      { title: 'Instructional Design', difficulty: 'moderate', description: 'Plan lessons and teaching materials effectively.' },
      { title: 'Educational Presentation Skills', difficulty: 'easy', description: 'Create lessons that feel clear and engaging.' },
    ],
  },
  Undergraduate: {
    Information Technology: [
      { title: 'Web Application Development', difficulty: 'moderate', description: 'Build interactive websites and apps with HTML, CSS and JS.' },
      { title: 'Intro to Data Science', difficulty: 'moderate', description: 'Learn how to analyze data, build charts, and make decisions.' },
      { title: 'Cybersecurity Basics', difficulty: 'hard', description: 'Understand security risks and how to protect systems.' },
    ],
    Business: [
      { title: 'Project Management', difficulty: 'moderate', description: 'Manage teams, timelines, and basic business plans.' },
      { title: 'Small Business Strategy', difficulty: 'moderate', description: 'Learn practical ways to grow a startup or project.' },
      { title: 'Market Research', difficulty: 'moderate', description: 'Study customers and industry trends.' },
    ],
    Design: [
      { title: 'User Experience Design', difficulty: 'moderate', description: 'Design products and services that are easy to use.' },
      { title: 'Motion Graphics', difficulty: 'hard', description: 'Create animated visuals for brand stories and ads.' },
      { title: 'Design Systems', difficulty: 'hard', description: 'Build consistent design language across products.' },
    ],
    Science: [
      { title: 'Research Methods', difficulty: 'moderate', description: 'Learn how to plan experiments and collect data.' },
      { title: 'Environmental Science', difficulty: 'moderate', description: 'Study ecosystems, sustainability, and real-world solutions.' },
      { title: 'Statistics for Science', difficulty: 'moderate', description: 'Use data to understand experiments and outcomes.' },
    ],
    Teaching: [
      { title: 'Education Psychology', difficulty: 'moderate', description: 'Understand how learners think and grow.' },
      { title: 'Digital Teaching Tools', difficulty: 'moderate', description: 'Use online tools and media in teaching effectively.' },
      { title: 'Classroom Leadership', difficulty: 'hard', description: 'Lead student groups and plan advanced lessons.' },
    ],
  },
  Graduate: {
    Information Technology: [
      { title: 'Data Engineering', difficulty: 'hard', description: 'Build systems that store, process, and manage data.' },
      { title: 'Machine Learning', difficulty: 'hard', description: 'Create intelligent systems using data models.' },
      { title: 'Cloud Computing', difficulty: 'hard', description: 'Learn the cloud platforms used by businesses today.' },
    ],
    Business: [
      { title: 'Leadership & Strategy', difficulty: 'hard', description: 'Lead teams and create long-term business plans.' },
      { title: 'Financial Analysis', difficulty: 'hard', description: 'Use financial data to make smart business decisions.' },
      { title: 'Organizational Behavior', difficulty: 'hard', description: 'Study how people work together in companies.' },
    ],
    Design: [
      { title: 'Product Design Leadership', difficulty: 'hard', description: 'Manage design projects and team collaboration.' },
      { title: 'Advanced UX Research', difficulty: 'hard', description: 'Study users deeply and design better experiences.' },
      { title: 'Service Design', difficulty: 'hard', description: 'Design entire user journeys and systems.' },
    ],
    Science: [
      { title: 'Advanced Research Methods', difficulty: 'hard', description: 'Plan large-scale studies and scientific investigations.' },
      { title: 'Sustainable Technologies', difficulty: 'hard', description: 'Create solutions for energy, health, and environment.' },
      { title: 'Innovation in Science', difficulty: 'hard', description: 'Develop new ideas from lab work to real products.' },
    ],
    Teaching: [
      { title: 'Curriculum Leadership', difficulty: 'hard', description: 'Design advanced programs and learning pathways.' },
      { title: 'Educational Policy', difficulty: 'hard', description: 'Learn how education systems and policy decisions work.' },
      { title: 'Teacher Coaching', difficulty: 'hard', description: 'Mentor other teachers and support professional growth.' },
    ],
  },
};

const bookRecommendations = {
  easy: [
    'Learn with Simple Examples: A beginner friendly guide',
    'Study Skills for Faster Learning',
    'How to Build a Strong Resume Step by Step',
  ],
  moderate: [
    'Practical Projects for Skill Growth',
    'Career Planning and Growth',
    'Freelance and Job Ready Skills Guide',
  ],
  hard: [
    'Advanced Techniques for Career Success',
    'Professional Skills and Leadership',
    'Effective Resume and Interview Preparation',
  ],
};

const chatResponses = [
  { keywords: ['course', 'suggest'], answer: 'I recommend starting with the course that matches your qualification, interest, and career goal. For example, if your goal is Software Developer and you enjoy IT, begin with Web Application Development or Programming Fundamentals.' },
  { keywords: ['resume', 'cv'], answer: 'Add certificates, short projects, volunteer learning, and skills. Use your strongest skill and course name clearly in the resume summary.' },
  { keywords: ['book', 'read'], answer: 'Use the recommended books and practice guides. Begin with easy learning books, then move to project-based and career-ready reading.' },
  { keywords: ['test', 'exam'], answer: 'Take small weekly quizzes, review what you missed, and repeat the same topic until you feel confident. This builds preparation and reduces exam stress.' },
  { keywords: ['mentor', 'guide'], answer: 'The mentor suggests a clear path: start easy, use books, practice with a small project, then choose an advanced course and update your resume.' },
  { keywords: ['career', 'goal'], answer: 'Choose a career goal that fits your interest and strongest skill. The right path will let you learn faster and build a better resume.' },
];

const quizAnswers = {
  q1: 'practice',
  q2: 'structure',
  q3: 'projects',
};

function getEasyCourses(courses, pace) {
  let filtered = courses.filter(course => course.difficulty === 'easy');
  if (pace === 'Fast' && filtered.length === 0) {
    filtered = courses.slice(0, 2);
  }
  return filtered.length ? filtered : courses.slice(0, 2);
}

function getCareerFitScore(interest, goal, skill, hours) {
  let score = 45;
  const goalMap = {
    'Software Developer': 'Information Technology',
    'Data Analyst': 'Information Technology',
    'Graphic Designer': 'Design',
    'Business Manager': 'Business',
    'Researcher': 'Science',
    'Teacher': 'Teaching',
  };
  if (goalMap[goal] === interest) score += 30;
  if (skill === 'Technical Thinking' && ['Software Developer', 'Data Analyst'].includes(goal)) score += 15;
  if (skill === 'Creativity' && goal === 'Graphic Designer') score += 15;
  if (skill === 'Communication' && goal === 'Teacher') score += 15;
  if (skill === 'Leadership' && goal === 'Business Manager') score += 15;
  if (hours === '20') score += 10;
  if (hours === '15') score += 5;
  score = Math.min(100, score);
  const label = score >= 80 ? 'Excellent fit' : score >= 60 ? 'Good fit' : 'Build skills further';
  return { score, label };
}

function getNextCourseSuggestions(goal, interest) {
  const mapping = {
    'Software Developer': ['Programming Fundamentals', 'Web Application Development', 'Frontend Tools'],
    'Data Analyst': ['Intro to Data Science', 'Statistics for Science', 'Data Visualization'],
    'Graphic Designer': ['Graphic Design Fundamentals', 'Portfolio Building', 'Motion Graphics'],
    'Business Manager': ['Project Management', 'Digital Marketing', 'Small Business Strategy'],
    'Researcher': ['Research Methods', 'Advanced Research Methods', 'Environmental Science'],
    'Teacher': ['Foundations of Teaching', 'Classroom Management', 'Digital Teaching Tools'],
  };
  return mapping[goal] || ['Career planning skills', 'Soft skills training', 'Resume building'];
}

function getAdvancedCourseSuggestions(courses, easyCourses) {
  const easyTitles = easyCourses.map(course => course.title);
  return courses.filter(course => !easyTitles.includes(course.title)).slice(0, 3);
}

function showPage(page) {
  pageAssessment.classList.add('page-hidden');
  pageQuiz.classList.add('page-hidden');
  pageResults.classList.add('page-hidden');
  page.classList.remove('page-hidden');
}

function buildResultContent(qualification, interest, pace, learningStyle, hours, goal, skill) {
  const matchedCourses = courseDatabase[qualification][interest] || [];
  const easyCourses = getEasyCourses(matchedCourses, pace);
  const advancedCourses = getAdvancedCourseSuggestions(matchedCourses, easyCourses);
  const careerFit = getCareerFitScore(interest, goal, skill, hours);
  const nextCourses = getNextCourseSuggestions(goal, interest);

  return {
    summary: `Based on your ${qualification}, interest in ${interest}, goal to become a ${goal}, strongest skill in ${skill}, and ${hours} weekly hours, these are the recommended learning options. Start with easy courses, then move to higher-level training and resume-building actions.`,
    courses: easyCourses,
    advancedCourses,
    nextCourses,
    careerFit,
    training: [
      `${qualification} success track: begin with the most accessible ${interest} courses and build confidence.`,
      `Use real practice tasks and weekly tests to track progress.`,
      `Create one small project or showcase item from your chosen course.`,
      `Study recommended books and note the skills you want to add to your resume.`,
    ],
    researchBooks: [
      `A practical guide to ${interest} fundamentals`,
      `Industry insights for ${goal} training`,
      'Research methods for better project work',
    ],
    testSuggestions: [
      'Take weekly small quizzes on key topics.',
      'Review each quiz result and note the weak concepts.',
      'Use mock questions from the recommended books and online practice.',
    ],
    resumeTips: [
      `Add your course, books read, and strongest skill (${skill}) on your resume.`,
      'List one practical project or training certificate under achievements.',
      'Mention how this course prepares you for your target career goal.',
    ],
    books: bookRecommendations[easyCourses.some(c => c.difficulty === 'easy') ? 'easy' : 'moderate'],
  };
}

function renderRecommendations(data) {
  resultSummary.innerHTML = `<h3>Result Summary</h3><p>${data.summary}</p>`;
  courseList.innerHTML = `<h3>Recommended Courses</h3>${data.courses.map(course => `<div class="result-card"><strong>${course.title}</strong><p>${course.description}</p><p><strong>Difficulty:</strong> ${course.difficulty}</p></div>`).join('')}`;
  if (data.advancedCourses.length) {
    courseList.innerHTML += `<h3>Next Level Courses</h3>${data.advancedCourses.map(course => `<div class="result-card"><strong>${course.title}</strong><p>${course.description}</p><p><strong>Difficulty:</strong> ${course.difficulty}</p></div>`).join('')}`;
  }
  courseList.innerHTML += `<h3>Suggested Career Path Courses</h3><div class="result-card"><ul>${data.nextCourses.map(item => `<li>${item}</li>`).join('')}</ul></div>`;
  trainingList.innerHTML = `<h3>Training & Test Plan</h3>${data.training.map(item => `<div class="result-card"><p>${item}</p></div>`).join('')}`;
  trainingList.innerHTML += `<div class="result-card"><strong>Recommended books:</strong><ul>${data.books.map(book => `<li>${book}</li>`).join('')}</ul></div>`;
  researchList.innerHTML = `<h3>Research Books</h3><div class="result-card"><ul>${data.researchBooks.map(book => `<li>${book}</li>`).join('')}</ul></div>`;
  testList.innerHTML = `<h3>Test Plan</h3><div class="result-card"><ul>${data.testSuggestions.map(item => `<li>${item}</li>`).join('')}</ul></div>`;
  resumeList.innerHTML = `<h3>Resume Suggestions</h3>${data.resumeTips.map(item => `<div class="result-card"><p>${item}</p></div>`).join('')}`;
  updateCareerPathScore(data.careerFit);
}

function renderFinalResults(data, quiz) {
  careerOverview.innerHTML = `<h3>Career Overview</h3><p>Your chosen career goal is <strong>${savedAssessment.goal}</strong> with a ${data.careerFit.label} score of ${data.careerFit.score}%.</p><p>After your quiz, this guidance is based on your readiness and selected learning path.</p>`;
  renderRecommendations(data);
  if (quiz.score < 3) {
    careerOverview.innerHTML += '<p><strong>Mentor note:</strong> practice more on project-based learning and take the recommended tests again to improve your score.</p>';
  } else {
    careerOverview.innerHTML += '<p><strong>Mentor note:</strong> you are ready to move ahead with confidence. Focus on practical projects and research books.</p>';
  }
}

function updateCareerPathScore(careerFit) {
  careerPathScore.textContent = `${careerFit.label} (${careerFit.score}% match for your selected career path).`;
}

assessmentForm.addEventListener('submit', event => {
  event.preventDefault();

  savedAssessment = {
    qualification: qualificationInput.value,
    interest: interestInput.value,
    pace: paceInput.value,
    learningStyle: learningStyleInput.value,
    hours: hoursInput.value,
    goal: careerGoalInput.value,
    skill: strongSkillInput.value,
  };

  quizResult.innerHTML = '<p>Complete the quiz to review the correct answers and move to career recommendations.</p>';
  quizNextButton.classList.add('page-hidden');
  showPage(pageQuiz);
});

quizForm.addEventListener('submit', event => {
  event.preventDefault();
  const q1 = quizForm.elements.q1.value;
  const q2 = quizForm.elements.q2.value;
  const q3 = quizForm.elements.q3.value;
  const answers = [q1, q2, q3];
  let score = 0;
  answers.forEach((value, index) => {
    if (value === quizAnswers[`q${index + 1}`]) score += 1;
  });
  savedQuiz = { score, answers };
  const assessment = score === 3 ? 'Great readiness! Focus on projects and resume-building now.' : score === 2 ? 'Good readiness! Keep practicing and review one or two weak areas.' : 'Work on habits: set goals, use projects, and ask for feedback from a mentor.';
  quizResult.innerHTML = `
    <h3>Quiz Score</h3>
    <p>You scored ${score} / 3.</p>
    <p>${assessment}</p>
    <h4>Correct Answers</h4>
    <ul>
      <li>1. Practice and projects</li>
      <li>2. Clear guidance and steps</li>
      <li>3. Project experience</li>
    </ul>
    <p>The best path is to follow practical projects, use guided training, and build your resume with real work.</p>
  `;
  quizNextButton.classList.remove('page-hidden');
});

quizNextButton.addEventListener('click', () => {
  if (!savedAssessment || !savedQuiz) return;
  const result = buildResultContent(
    savedAssessment.qualification,
    savedAssessment.interest,
    savedAssessment.pace,
    savedAssessment.learningStyle,
    savedAssessment.hours,
    savedAssessment.goal,
    savedAssessment.skill,
  );
  renderFinalResults(result, savedQuiz);
  showPage(pageResults);
});

function addChatMessage(text, type) {
  const message = document.createElement('div');
  message.className = `chat-message ${type}`;
  message.textContent = text;
  chatWindow.appendChild(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

chatForm.addEventListener('submit', event => {
  event.preventDefault();
  const userText = chatInput.value.trim();
  if (!userText) return;

  addChatMessage(userText, 'user');
  chatInput.value = '';

  const lowerText = userText.toLowerCase();
  const response = chatResponses.find(resp => resp.keywords.some(keyword => lowerText.includes(keyword)));
  const reply = response ? response.answer : 'I can help with course suggestions, resume tips, book recommendations, test planning, or choosing a career goal. Ask me anything related to your learning path.';

  setTimeout(() => addChatMessage(reply, 'bot'), 400);
});
