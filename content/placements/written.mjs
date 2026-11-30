/**
 * Written verbal practice in the TCS NQT style (written for this site):
 *  - Passage recall: read a short passage for 30 seconds, then write it from memory in 90 seconds.
 *  - Email writing: write a formal email of at least 100 words in 9 minutes.
 * These can't be marked automatically, so each task comes with key points (passage recall) or a
 * checklist and a sample answer (email) for students to check their own work.
 */
export const RECALL = { readSeconds: 30, writeSeconds: 90 };
export const EMAIL = { minutes: 9, minWords: 100 };

export const PASSAGES = [
  {
    id: 'remote-work',
    title: 'Working from home',
    text: 'Many companies now let employees work from home on some days of the week. Workers save time and money on travel, and many say they can focus better without office noise. However, working from home also has drawbacks. It can be harder to ask a quick question, new joiners may feel left out, and some people find it difficult to stop working in the evening. For this reason, many firms now prefer a mix of office and home days.',
    points: ['Many companies allow working from home on some days', 'Saves travel time and money; better focus', 'Drawbacks: harder to ask quick questions', 'New joiners may feel left out', 'Hard to stop working in the evening', 'Many firms prefer a mix of office and home days'],
  },
  {
    id: 'water-saving',
    title: 'Saving water in cities',
    text: 'Fast-growing cities often struggle to supply enough water in summer. One simple solution is rainwater harvesting, where rain from rooftops is collected and stored or sent back into the ground. This raises the level of groundwater and reduces the load on city supply. Some cities have made it compulsory for new buildings. Experts say that fixing leaking pipes is just as important, because a large share of treated water is lost before it reaches homes.',
    points: ['Growing cities struggle to supply water in summer', 'Rainwater harvesting collects rain from rooftops', 'It raises groundwater and reduces the load on supply', 'Some cities make it compulsory for new buildings', 'Fixing leaking pipes is equally important', 'Much treated water is lost before reaching homes'],
  },
  {
    id: 'online-learning',
    title: 'Learning online',
    text: 'Online courses have made it possible for students to learn from teachers anywhere in the world. They can study at their own pace and replay lessons they did not understand. But online learning needs discipline. Without a fixed timetable, many learners start a course and never finish it. Studies suggest that students do better when they set weekly goals, study with a friend, and take short tests to check what they have learnt.',
    points: ['Online courses let students learn from teachers anywhere', 'Study at own pace; replay lessons', 'Needs discipline', 'Without a timetable many never finish', 'Do better with weekly goals and studying with a friend', 'Short tests help check learning'],
  },
  {
    id: 'electric-vehicles',
    title: 'Electric vehicles',
    text: 'Electric scooters and cars are becoming more common on Indian roads. They produce no exhaust smoke and are cheaper to run than petrol vehicles. Their main problems are the high purchase price and the shortage of charging points, especially outside big cities. Governments are offering subsidies to reduce the price, and companies are building more charging stations. As battery prices fall, electric vehicles are expected to become much more affordable.',
    points: ['Electric scooters and cars are becoming common', 'No exhaust smoke; cheaper to run than petrol', 'Problems: high purchase price', 'Few charging points outside big cities', 'Subsidies and more charging stations are helping', 'Falling battery prices will make them affordable'],
  },
  {
    id: 'cyber-safety',
    title: 'Staying safe online',
    text: 'Online fraud often begins with a message that creates a sense of urgency, such as a warning that your bank account will be blocked. The message asks you to click a link or share a one-time password. Banks never ask for passwords or OTPs by phone or message. The safest habit is to pause, avoid clicking unknown links, and contact the bank directly using the number on its official website or card.',
    points: ['Fraud often starts with an urgent message', 'Example: warning that a bank account will be blocked', 'Asks you to click a link or share an OTP', 'Banks never ask for passwords or OTPs', 'Pause and avoid unknown links', 'Contact the bank using its official number'],
  },
  {
    id: 'team-meetings',
    title: 'Better meetings',
    text: 'Many employees feel that they spend too much time in meetings that do not lead to decisions. A good meeting has a clear purpose and an agenda shared in advance. Only the people who need to be there should be invited. The meeting should start and end on time, and someone should note the decisions and who will do what. Sending these notes afterwards makes sure that nothing is forgotten.',
    points: ['Many meetings do not lead to decisions', 'Good meetings have a clear purpose and an agenda shared in advance', 'Invite only those who need to be there', 'Start and end on time', 'Note decisions and who will do what', 'Send the notes afterwards'],
  },
  {
    id: 'plastic-waste',
    title: 'Plastic waste',
    text: 'Single-use plastic, such as carry bags and straws, is used for a few minutes but can stay in the environment for hundreds of years. Much of it ends up in rivers and the sea, where it harms fish and birds. Several states have banned some single-use items. Reducing use is the most effective step, followed by reusing items and recycling what cannot be avoided. Carrying a cloth bag and a water bottle are easy places to start.',
    points: ['Single-use plastic is used briefly but lasts hundreds of years', 'Much reaches rivers and the sea and harms fish and birds', 'Several states have banned some items', 'Reduce first, then reuse, then recycle', 'Carry a cloth bag and a water bottle'],
  },
  {
    id: 'first-job',
    title: 'Starting your first job',
    text: 'The first few months in a new job are mostly about learning. New employees should not worry about knowing everything on the first day. It helps to ask questions early, take notes, and understand how your work fits into the team\'s goals. Being on time and meeting small deadlines builds trust quickly. Asking your manager for feedback every few weeks also shows that you are serious about improving.',
    points: ['First months are mostly about learning', 'No need to know everything on day one', 'Ask questions early and take notes', 'Understand how your work fits team goals', 'Punctuality and small deadlines build trust', 'Ask for feedback every few weeks'],
  },
];

export const EMAILS = [
  {
    id: 'leave-request',
    title: 'Request for leave',
    situation: 'You work as a software engineer at a company. Your sister\'s wedding is next month and you need five days of leave. Write an email to your manager, Ms. Kavya Rao, requesting leave.',
    include: ['The dates of leave (five working days)', 'The reason', 'How your work will be handled while you are away', 'That you will be reachable for anything urgent'],
    sample: `Subject: Leave request from 12 to 16 January

Dear Ms. Rao,

I would like to request leave for five working days, from Monday, 12 January to Friday, 16 January, for my sister's wedding.

Before I leave, I will complete the login module tests that are due this week and hand over my open tickets to Arjun, who is familiar with the module. I will also update the task tracker so the team can see the status of my work.

If anything urgent comes up, I will be reachable on my phone and will check email once a day.

Please let me know if these dates suit the team. I am happy to adjust them if needed.

Thank you for considering my request.

Regards,
Rahul Verma
Software Engineer`,
  },
  {
    id: 'delayed-delivery',
    title: 'Informing a client of a delay',
    situation: 'You are a project coordinator. A software release promised to your client, Mr. Sharma, will be delayed by one week because testing found a serious bug. Write an email informing him of the delay.',
    include: ['An apology', 'The reason for the delay, briefly', 'The new delivery date', 'What you are doing to prevent further delay', 'An offer to discuss'],
    sample: `Subject: Revised delivery date for release 2.1

Dear Mr. Sharma,

I am writing to let you know that release 2.1, planned for 10 March, will be delayed by one week. I apologise for the inconvenience this may cause.

During final testing, our team found a serious issue in the payment module. We decided not to release the update until it is fully fixed, as it could affect your customers.

The new delivery date is 17 March. Our developers are working on the fix now, and we have added an extra round of testing to make sure no other issues remain. I will send you a short progress update every two days until the release.

If you would like to discuss this, I would be happy to set up a call at a time that suits you.

Thank you for your patience and understanding.

Yours sincerely,
Neha Kapoor
Project Coordinator`,
  },
  {
    id: 'laptop-issue',
    title: 'Reporting a faulty laptop',
    situation: 'The laptop given to you by your company keeps shutting down without warning, and you have lost work twice this week. Write an email to the IT support team asking for help.',
    include: ['Your employee ID and laptop details', 'The problem, clearly described', 'How it is affecting your work', 'A request for repair or replacement', 'When you are available'],
    sample: `Subject: Laptop shutting down without warning – request for repair

Dear IT Support Team,

I am writing to report a problem with my company laptop (asset number LT-4521). My employee ID is 108734.

For the past week, the laptop has been shutting down suddenly, even when the battery is fully charged. This happened four times, and twice I lost unsaved work. The fan also becomes very loud just before it shuts down, so the laptop may be overheating.

This is affecting my work, as I am in the middle of preparing a client report due on Friday.

Could you please check the laptop and either repair it or provide a replacement? I am available at my desk on the third floor between 10 a.m. and 5 p.m. any day this week.

Thank you for your help.

Regards,
Sana Ahmed
Analyst, Finance Team`,
  },
  {
    id: 'training-feedback',
    title: 'Feedback on a training programme',
    situation: 'You have just completed a two-week training programme for new joiners. The HR department, led by Mr. Prakash, has asked for your feedback. Write an email sharing what was useful and what could be improved.',
    include: ['Thanks for the training', 'Two things that were useful', 'One or two suggestions for improvement', 'A polite closing'],
    sample: `Subject: Feedback on the new joiner training programme

Dear Mr. Prakash,

Thank you for organising the two-week training programme for new joiners. I found it very helpful in understanding how the company works.

Two parts were especially useful. The hands-on sessions on our project tools helped me start work on my first task without much help, and the session on communicating with clients gave me practical tips that I have already used.

I would like to suggest two improvements. Some sessions were very long, and short breaks every hour would help people stay focused. It would also help to receive the session materials in advance, so that we can prepare questions.

Thank you again for a well-planned programme. I am happy to share more details if needed.

Regards,
Priya Nair
Associate Software Engineer`,
  },
  {
    id: 'meeting-reschedule',
    title: 'Rescheduling a meeting',
    situation: 'You had arranged a project review meeting with your team for Thursday at 3 p.m. Your manager has asked you to attend a client visit at the same time. Write an email to your team rescheduling the meeting.',
    include: ['That the meeting cannot happen at the original time', 'The reason, briefly', 'A new date and time', 'What to prepare', 'A request to confirm'],
    sample: `Subject: Project review meeting moved to Friday, 11 a.m.

Dear Team,

I am sorry to inform you that our project review meeting planned for Thursday at 3 p.m. cannot take place at that time, as I have been asked to attend a client visit.

I would like to move the meeting to Friday at 11 a.m. in the same meeting room. The meeting will last about one hour, and we will cover the progress of each module and any risks to the deadline.

Before the meeting, please update the status of your tasks in the tracker and note any problems you would like to discuss.

Kindly reply by Thursday afternoon to confirm that the new time works for you. If it does not, please suggest another slot on Friday.

Thank you for your understanding.

Best regards,
Karthik Reddy
Team Lead`,
  },
  {
    id: 'internship-enquiry',
    title: 'Enquiring about an internship',
    situation: 'You are a final-year engineering student. You saw on a company\'s website that it offers summer internships in data analytics, but the application date is not mentioned. Write an email to the company\'s HR team enquiring about it.',
    include: ['Who you are', 'Which internship you are interested in', 'A brief mention of your relevant skills', 'Your questions (dates, eligibility, process)', 'Thanks'],
    sample: `Subject: Enquiry about the summer internship in data analytics

Dear HR Team,

My name is Arjun Patel, and I am a final-year B.E. student in Computer Science. I read on your website that your company offers summer internships in data analytics, and I am very interested in applying.

I have completed courses in Python and SQL, and for my final-year project I am analysing sales data to predict demand. I would like to build on these skills with practical experience at your company.

Could you please let me know when applications for this year's internship will open, what the eligibility criteria are, and what the selection process involves?

I have attached my resume for your reference. Thank you for your time, and I look forward to hearing from you.

Yours sincerely,
Arjun Patel
Final-year B.E. (Computer Science)`,
  },
];

/** What every formal email in the test should have; shown with each task. */
export const EMAIL_CHECKLIST = [
  'A subject line that says what the email is about',
  'A formal greeting (Dear Mr./Ms. Name, or Dear Team)',
  'An opening line that states the purpose straight away',
  'Every point the question asks for, each in its own short paragraph',
  'At least 100 words, in full sentences, with no SMS language',
  'A polite closing line and a sign-off (Regards, your name and role)',
  'Correct spelling, capital letters and punctuation; a quick read-through before submitting',
];

/**
 * Essay writing (Infosys English Writing: a short essay or formal email in 10 minutes; Wipro,
 * Tech Mahindra and others also ask for essays). Each topic has an outline and a sample answer.
 */
export const ESSAY = { minutes: 10, minWords: 150 };
export const ESSAYS = [
  {
    id: 'internships-compulsory',
    title: 'Should internships be compulsory for engineering students?',
    outline: ['Introduction: what internships are and why the question matters', 'Point for: real work experience, skills colleges cannot teach', 'Point for: helps students choose a career and get jobs', 'Concern: not every student can find a good internship; quality matters', 'Conclusion: your view in one or two sentences'],
    sample: `Internships give students a chance to work in a real company before they graduate. Many people now ask whether they should be compulsory for every engineering student. I believe they should, as long as colleges help students find good ones.

The biggest benefit is experience. In college we learn theory, but at work we learn to meet deadlines, work in a team and solve problems that have no answer at the back of the book. These skills are hard to teach in a classroom.

Internships also help students decide what they want to do. A student who spends two months in testing or data analysis knows much more about that job than one who has only read about it. Employers also prefer candidates who have worked before, because they need less training and settle into a team faster. A good internship can even turn into a job offer at the end of the course.

However, not every student can easily find a good internship, especially in smaller towns. If internships become compulsory, colleges must partner with companies and make sure the work is meaningful, not just photocopying.

In conclusion, compulsory internships would make engineers more ready for work, provided colleges support students in finding them.`,
  },
  {
    id: 'ai-jobs',
    title: 'Is artificial intelligence creating more jobs than it replaces?',
    outline: ['Introduction: AI is changing how work is done', 'Jobs being replaced: repetitive tasks such as data entry and basic support', 'Jobs being created: building, training, checking and using AI tools', 'What matters: learning new skills', 'Conclusion: balanced view'],
    sample: `Artificial intelligence is changing the way many jobs are done. Some people fear that it will take away jobs, while others believe it will create new ones. In my view, AI will change jobs more than it removes them, but only for people who keep learning.

It is true that AI can do some tasks faster than humans. Simple data entry, answering common customer questions and checking documents can now be automated. People whose work is mostly repetitive may find their jobs at risk.

At the same time, AI is creating new kinds of work. Companies need people to build AI systems, prepare and check data, test the results and use these tools to serve customers better. Even in non-technical jobs, a person who knows how to use AI well can do more in less time. History shows a similar pattern: computers removed many typing jobs, but created far more jobs in software, support and design.

The key is skills. Workers and students who learn to use AI as a helper, and who build skills such as problem solving and communication, will find more opportunities, not fewer.

In conclusion, AI will replace some tasks, but it will also open new jobs for those who are ready to learn.`,
  },
  {
    id: 'online-vs-classroom',
    title: 'Online learning or classroom learning: which is better?',
    outline: ['Introduction: both are common now', 'Online: flexible, low cost, learn from anywhere', 'Classroom: discipline, direct doubt clearing, friends and teamwork', 'Best of both: blended learning', 'Conclusion'],
    sample: `Online learning has grown quickly in recent years, and many students now take courses on their phones and laptops. Yet classrooms are still the main way most of us study. Each has clear strengths, and the best choice is often a mix of both.

Online learning is flexible. Students can study at any time, replay a lesson they did not understand and learn from good teachers in other cities or countries. It is also cheaper, because there is no travel or hostel cost, which matters a great deal for students from small towns and low-income families.

Classroom learning, on the other hand, builds discipline. A fixed timetable keeps students regular, and they can ask doubts and get answers immediately. Working with classmates also teaches teamwork and communication, which are important in any job.

For these reasons, many colleges now use blended learning: lectures and projects in class, with recorded lessons and online tests for revision. This gives students the structure of a classroom and the flexibility of online study. Teachers can also use class time for discussion and problem solving instead of only giving lectures, which most students find more interesting.

In conclusion, neither method is perfect alone. Combining them gives students the best of both.`,
  },
  {
    id: 'social-media-students',
    title: 'Is social media good or bad for students?',
    outline: ['Introduction: most students use social media every day', 'Benefits: learning content, staying in touch, finding opportunities', 'Problems: distraction, comparison, misinformation', 'How to use it well: limits and choosing what to follow', 'Conclusion'],
    sample: `Almost every student today uses social media for several hours a day. Whether it is good or bad depends mainly on how it is used.

Used well, social media can help students. There are many free videos and posts that explain difficult topics simply. Students can stay in touch with friends and teachers, join study groups and hear about internships and job openings that they might otherwise miss. Some even use it to show their projects to future employers.

However, it also has clear problems. Endless scrolling wastes time that could be spent studying or sleeping. Seeing only the best moments of other people's lives can make students feel that they are not doing well enough. False news also spreads quickly, and students may believe it without checking.

The answer is not to give up social media completely but to use it with control. Setting time limits, turning off unnecessary notifications and following pages that teach something useful can make a big difference. Checking a fact on a reliable website before sharing it also stops students from spreading rumours.

In conclusion, social media is a tool. It is good for students who control it, and harmful for those who let it control them.`,
  },
  {
    id: 'clean-cities',
    title: 'How can we keep our cities clean?',
    outline: ['Introduction: why clean cities matter (health, tourism, pride)', 'Role of the government: regular collection, dustbins, recycling', 'Role of citizens: segregate waste, do not litter', 'Role of schools and colleges: awareness, cleanliness drives', 'Conclusion'],
    sample: `A clean city is healthier and more pleasant to live in. It also attracts visitors and businesses. Yet many Indian cities still struggle with garbage on roads and in drains. Keeping cities clean needs effort from both the government and citizens.

The government must provide the basics. Garbage should be collected every day, there should be enough dustbins in public places, and waste should be sent for recycling instead of being dumped in open land. Fines for littering can also help if they are applied fairly. Public toilets must be clean and easy to find, because a lack of them is one of the main reasons streets become dirty.

Citizens have an equally important role. If every household separates wet and dry waste, recycling becomes much easier. Simple habits, such as not throwing wrappers on the road and carrying a cloth bag, add up when millions of people follow them. Residents' associations can also organise regular clean-up drives in their own colonies.

Schools and colleges can spread awareness. Cleanliness drives, competitions and lessons on waste management teach young people habits that they carry for life.

In conclusion, clean cities are possible when the government provides the system and every citizen does their part.`,
  },
  {
    id: 'work-from-home',
    title: 'Work from home: advantages and disadvantages',
    outline: ['Introduction: common since the pandemic', 'Advantages: no travel, flexible hours, better focus for some', 'Disadvantages: less team contact, hard for new joiners, long hours', 'Hybrid model as a middle path', 'Conclusion'],
    sample: `Working from home became common during the pandemic, and many companies still allow it. It has clear advantages and disadvantages for both employees and employers.

The biggest advantage is time. Employees save hours every week that they would otherwise spend travelling. Many also find that they can concentrate better at home, away from office noise, and they have more flexibility to look after their families. Companies, too, can save money on office space and electricity.

However, working from home has drawbacks. It is harder to ask a colleague a quick question or to build friendships at work. New employees in particular may learn more slowly without seeing how experienced colleagues work. Some people also find it difficult to separate work from home life and end up working longer hours.

Because of this, many companies now follow a hybrid model, with a few days in the office and the rest at home. This keeps the benefits of flexibility while still giving teams time together. Office days can be used for meetings, training and planning, while home days are kept for focused individual work.

In conclusion, work from home is useful, but a balance with office days works best for most people.`,
  },
];

ESSAYS.push(
  {
    id: 'team-member-not-contributing',
    title: 'A member of your project team is not doing their share of the work. What would you do?',
    outline: ['Introduction: the situation and why it matters', 'First step: talk to them privately and find out why', 'Second step: agree clear tasks and deadlines', 'If nothing changes: involve the team lead, with facts', 'Conclusion: what you learn about teamwork'],
    sample: `In a team project, every member's work depends on the others. If one person does not do their share, deadlines slip and the rest of the team becomes frustrated. I would handle this calmly and step by step.

First, I would speak to the person privately instead of complaining about them to others. There may be a reason I do not know about, such as a family problem, poor health or difficulty with the task. Listening first shows respect and often solves the problem by itself.

Next, I would suggest that the team divides the remaining work clearly, with one owner and one deadline for each task, written down where everyone can see it. When responsibilities are clear, it is harder for anyone to fall behind without being noticed, and easier to help someone who is struggling.

If the situation still does not improve, I would inform the team lead or teacher. I would explain the facts, such as which tasks were missed and when, rather than making it personal.

In the end, the goal is to finish the project well, not to blame someone. Handling the problem early, honestly and politely protects both the work and the relationship within the team.`,
  },
  {
    id: 'deadline-and-mistake',
    title: 'You find a serious mistake in your work one day before the deadline. How would you handle it?',
    outline: ['Introduction: the situation', 'Do not hide it: tell your manager early', 'Explain the impact and propose a fix with a new estimate', 'Fix it carefully and test properly', 'Conclusion: honesty builds trust'],
    sample: `Finding a serious mistake in my own work just before a deadline would be stressful. However, the way I respond would matter more than the mistake itself.

The first thing I would do is tell my manager immediately. Hiding the problem and hoping nobody notices is risky, because the mistake could cause much bigger trouble later, for example for a customer. When a manager knows early, they can plan around it.

When I report it, I would explain three things clearly: what the mistake is, how it affects the work, and what I suggest doing about it. If it can be fixed in a few hours, I would say so. If it needs more time, I would ask whether the deadline can move slightly or whether a part of the work can be delivered first.

Then I would fix the mistake carefully and test the result properly, instead of rushing and creating a new problem. I might also ask a colleague to review the change, because a fresh pair of eyes often spots what I have missed.

Finally, I would think about why the mistake happened and how to avoid it next time, such as testing earlier. Owning a mistake honestly builds more trust than pretending to be perfect.`,
  },
  {
    id: 'technology-in-villages',
    title: 'How can technology improve life in Indian villages?',
    outline: ['Introduction: the gap between cities and villages', 'Education: online classes and digital libraries', 'Health: telemedicine and health records', 'Farming and money: weather, prices, UPI and government services', 'Challenges and conclusion'],
    sample: `Most Indians still live in villages, but many villages lack the schools, hospitals and jobs that cities have. Technology can help close this gap if it is used well.

In education, online classes and digital libraries can bring good teachers to students in remote areas. A student in a small village can now watch lessons from experts and prepare for competitive exams without moving to a city.

In health care, telemedicine allows a patient to consult a doctor by video, saving long and costly journeys. Simple digital health records can also help local health workers track pregnant women, children and patients with long-term illnesses.

For farmers, mobile apps give weather forecasts, crop advice and market prices, helping them decide when to sow and where to sell. Digital payments such as UPI and online access to government schemes reduce the need for middlemen and make sure benefits reach the right people.

However, technology only helps if villages have reliable internet, electricity and basic digital skills. Training programmes in local languages are just as important as the devices themselves, especially for older people and women who may not have used a smartphone before.

In conclusion, with the right infrastructure and training, technology can give villages much better access to education, health care and income.`,
  },
);

export const ESSAY_CHECKLIST = [
  'An introduction that states the topic and your view',
  'Two or three main points, each in its own paragraph',
  'A reason or example for every point',
  'A short conclusion that repeats your view in new words',
  'At least 150 words for Infosys or 200 for Wipro, in simple, correct sentences',
  'No spelling mistakes; a quick read-through before submitting',
];

/**
 * Spoken English practice (Accenture's communication assessment and similar AI-graded speaking
 * tests). Task types follow what candidates commonly report: reading aloud, listening and repeating,
 * building a sentence from jumbled phrases, retelling a short story and answering an open question.
 * The page reads prompts with the browser's speech voice and lets students record themselves; the
 * recording stays on the device.
 */
export const SPEAKING = {
  readAloud: [
    'Our team will review the project plan on Monday morning.',
    'Please make sure every document is signed before the meeting.',
    'The new software update improves both speed and security.',
    'Customer feedback helps us understand what we need to change.',
    'She completed the training programme with excellent results.',
    'The office will remain closed on Friday because of the festival.',
    'Regular exercise and enough sleep improve concentration at work.',
    'We should test the application carefully before we release it.',
    'The report shows that sales increased in every region last quarter.',
    'Clear communication saves time and prevents misunderstandings.',
  ],
  repeat: [
    'The meeting has been moved to three o\'clock.',
    'Please send me the updated file by this evening.',
    'He has worked in this company for five years.',
    'Our manager asked us to finish the task quickly.',
    'The training session starts right after lunch.',
    'Could you explain the last point once again?',
    'The client was happy with the final design.',
    'We need more time to solve this problem properly.',
    'Turn off the lights when you leave the room.',
    'The results will be announced next week.',
  ],
  builds: [
    [['to the office', 'she walks', 'every morning'], 'She walks to the office every morning.'],
    [['the report', 'has finished', 'the team'], 'The team has finished the report.'],
    [['in the evening', 'the meeting', 'was cancelled'], 'The meeting was cancelled in the evening.'],
    [['a new phone', 'last week', 'he bought'], 'He bought a new phone last week.'],
    [['before the deadline', 'we must submit', 'the project'], 'We must submit the project before the deadline.'],
    [['very helpful', 'the trainer', 'was'], 'The trainer was very helpful.'],
    [['the email', 'please read', 'carefully'], 'Please read the email carefully.'],
    [['at the station', 'were waiting', 'the passengers'], 'The passengers were waiting at the station.'],
  ],
  stories: [
    { text: 'Ravi wanted to learn to code, but he had no laptop. He started practising on his phone every evening after college. After six months, he built a small app that helped his classmates share notes. A local company saw the app and offered him an internship.', points: ['Ravi had no laptop', 'He practised on his phone every evening', 'After six months he built an app for sharing notes', 'A company offered him an internship'] },
    { text: 'On the day of her interview, Priya missed her bus. Instead of panicking, she called the office, explained the situation and asked if she could join thirty minutes late. The interviewer agreed. Later he told her that her calm and honest call had impressed him.', points: ['Priya missed her bus on interview day', 'She called the office and explained', 'She asked to join thirty minutes late and they agreed', 'Her calm, honest call impressed the interviewer'] },
    { text: 'A small shop near a college was losing customers to a big supermarket. The owner started a delivery service using his son\'s bicycle and took orders on WhatsApp. Students liked the quick delivery, and within a few months his sales were higher than before.', points: ['A small shop was losing customers to a supermarket', 'The owner started deliveries by bicycle', 'He took orders on WhatsApp', 'Within months sales were higher than before'] },
    { text: 'Arjun\'s team project was almost finished when the files were accidentally deleted. Arjun remembered that he had saved a backup online the night before. The team restored the files, finished the work on time and decided to keep backups every day after that.', points: ['The team\'s project files were accidentally deleted', 'Arjun had saved an online backup the night before', 'They restored the files and finished on time', 'They decided to keep daily backups'] },
    { text: 'Meena was nervous about speaking in English at work. She began by reading a short news article aloud every morning and recording herself. Each week she noticed fewer mistakes. After three months she volunteered to present her team\'s work to the client.', points: ['Meena was nervous about speaking English at work', 'She read a news article aloud every morning and recorded herself', 'She made fewer mistakes each week', 'After three months she presented to a client'] },
  ],
  questions: [
    { q: 'Tell me about a time you solved a problem in a team.', tip: 'Situation, what you did, the result. Speak for about 45 seconds.' },
    { q: 'What do you like to do in your free time, and why?', tip: 'Name one activity, say why you enjoy it and what it teaches you.' },
    { q: 'Why do you want to work in the IT industry?', tip: 'Give two clear reasons and connect them to your skills.' },
    { q: 'Describe your college and what you have learnt there.', tip: 'Where it is, your course, one or two things you learnt, one memorable moment.' },
    { q: 'What is one skill you want to improve this year, and how?', tip: 'Name the skill, explain why it matters and your plan to improve it.' },
    { q: 'Do you prefer working alone or in a team? Explain.', tip: 'Choose one, give a reason and an example, and show you can do both.' },
  ],
};
