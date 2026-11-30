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
