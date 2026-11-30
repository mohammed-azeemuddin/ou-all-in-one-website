/**
 * Verbal types listed for the Infosys test: word analogies and sentence selection.
 * Written for this site.
 */

/** [A, B, C, correct D, wrong, wrong, wrong, relationship] — "A : B :: C : ?" */
export const WORD_ANALOGIES = [
  ['Doctor', 'Hospital', 'Teacher', 'School', 'Student', 'Book', 'Lesson', 'A doctor works in a hospital; a teacher works in a school.'],
  ['Pen', 'Write', 'Knife', 'Cut', 'Sharp', 'Kitchen', 'Steel', 'A pen is used to write; a knife is used to cut.'],
  ['Bird', 'Flock', 'Fish', 'School', 'Water', 'Fin', 'Net', 'A group of birds is a flock; a group of fish is a school.'],
  ['Ephemeral', 'Permanent', 'Scarce', 'Plentiful', 'Rare', 'Small', 'Hidden', 'The pairs are opposites: ephemeral (short-lived) vs permanent; scarce vs plentiful.'],
  ['Author', 'Novel', 'Composer', 'Symphony', 'Piano', 'Orchestra', 'Concert', 'An author creates a novel; a composer creates a symphony.'],
  ['Thermometer', 'Temperature', 'Barometer', 'Pressure', 'Weather', 'Rain', 'Height', 'A thermometer measures temperature; a barometer measures pressure.'],
  ['Hungry', 'Eat', 'Tired', 'Rest', 'Walk', 'Bed', 'Yawn', 'When hungry you eat; when tired you rest.'],
  ['Cub', 'Lion', 'Calf', 'Cow', 'Goat', 'Milk', 'Farm', 'A cub is a young lion; a calf is a young cow.'],
  ['Petal', 'Flower', 'Page', 'Book', 'Paper', 'Read', 'Ink', 'A petal is part of a flower; a page is part of a book.'],
  ['Brave', 'Cowardly', 'Generous', 'Stingy', 'Kind', 'Rich', 'Giving', 'Opposites: brave vs cowardly; generous vs stingy.'],
  ['Carpenter', 'Wood', 'Tailor', 'Cloth', 'Needle', 'Shop', 'Shirt', 'A carpenter works with wood; a tailor works with cloth.'],
  ['Drought', 'Rain', 'Famine', 'Food', 'Hunger', 'Village', 'Crop', 'A drought is a lack of rain; a famine is a lack of food.'],
  ['Pilot', 'Aeroplane', 'Captain', 'Ship', 'Sea', 'Crew', 'Port', 'A pilot controls an aeroplane; a captain commands a ship.'],
  ['Meticulous', 'Careful', 'Candid', 'Frank', 'Careless', 'Secret', 'Quiet', 'Synonyms: meticulous means careful; candid means frank.'],
  ['Seed', 'Tree', 'Egg', 'Bird', 'Shell', 'Nest', 'Yolk', 'A seed grows into a tree; an egg develops into a bird.'],
  ['Kilogram', 'Mass', 'Litre', 'Volume', 'Water', 'Weight', 'Length', 'A kilogram is a unit of mass; a litre is a unit of volume.'],
  ['Prologue', 'Book', 'Overture', 'Opera', 'Music', 'Ending', 'Singer', 'A prologue introduces a book; an overture introduces an opera.'],
  ['Novice', 'Expert', 'Beginning', 'End', 'Start', 'Middle', 'Learner', 'Opposites: novice vs expert; beginning vs end.'],
  ['Eye', 'See', 'Ear', 'Hear', 'Sound', 'Head', 'Noise', 'The eye is used to see; the ear is used to hear.'],
  ['Wolf', 'Howl', 'Snake', 'Hiss', 'Bite', 'Crawl', 'Poison', 'A wolf howls; a snake hisses.'],
  ['Mirror', 'Reflect', 'Sponge', 'Absorb', 'Clean', 'Wet', 'Soft', 'A mirror reflects; a sponge absorbs.'],
  ['Lethargic', 'Energetic', 'Transparent', 'Opaque', 'Clear', 'Glass', 'Bright', 'Opposites: lethargic vs energetic; transparent vs opaque.'],
  ['Bank', 'Money', 'Library', 'Books', 'Reading', 'Silence', 'Shelf', 'A bank keeps money; a library keeps books.'],
  ['Architect', 'Building', 'Programmer', 'Software', 'Computer', 'Office', 'Keyboard', 'An architect designs a building; a programmer writes software.'],
  ['Spark', 'Fire', 'Breeze', 'Storm', 'Air', 'Cloud', 'Cool', 'A spark is a small fire; a breeze is a mild wind, and a storm is a strong one. The pair goes from small to large.'],
  ['Hammer', 'Nail', 'Screwdriver', 'Screw', 'Tool', 'Metal', 'Box', 'A hammer drives a nail; a screwdriver turns a screw.'],
  ['Obsolete', 'Modern', 'Ancient', 'Recent', 'Old', 'Historic', 'Ruined', 'Opposites: obsolete vs modern; ancient vs recent.'],
  ['Chapter', 'Book', 'Scene', 'Play', 'Actor', 'Stage', 'Script', 'A chapter is a section of a book; a scene is a section of a play.'],
  ['Courageous', 'Fearless', 'Diligent', 'Hardworking', 'Lazy', 'Clever', 'Quick', 'Synonyms: courageous means fearless; diligent means hardworking.'],
  ['Clock', 'Time', 'Compass', 'Direction', 'North', 'Map', 'Needle', 'A clock shows time; a compass shows direction.'],
  ['Grape', 'Vine', 'Apple', 'Tree', 'Fruit', 'Juice', 'Red', 'Grapes grow on a vine; apples grow on a tree.'],
  ['Verbose', 'Concise', 'Timid', 'Bold', 'Shy', 'Quiet', 'Weak', 'Opposites: verbose (wordy) vs concise; timid vs bold.'],
  ['Painter', 'Brush', 'Writer', 'Pen', 'Story', 'Paper', 'Reader', 'A painter uses a brush; a writer uses a pen.'],
  ['Inch', 'Foot', 'Minute', 'Hour', 'Second', 'Clock', 'Day', 'An inch is a smaller unit within a foot; a minute is a smaller unit within an hour.'],
  ['Arid', 'Dry', 'Frigid', 'Cold', 'Warm', 'Wet', 'Windy', 'Synonyms in a stronger form: arid is very dry; frigid is very cold.'],
  ['Cotton', 'Shirt', 'Clay', 'Pot', 'Mud', 'Potter', 'Water', 'A shirt is made from cotton; a pot is made from clay.'],
];

/**
 * Sentence selection: a short context and four sentences; choose the one that is correct and says
 * what the context needs. Row: [context, best sentence, wrong, wrong, wrong, why].
 */
export const SENTENCE_SELECTION = [
  ['Choose the sentence that best tells a client the report will arrive late.', 'The report will reach you on Friday instead of Wednesday; we apologise for the delay.', 'The report is late, which happens sometimes.', 'Report coming Friday, sorry.', 'Due to the delay of the report which will be late, it is coming on Friday perhaps.', 'It is polite, clear about the new date and grammatically correct. The others are rude, too informal or confused.'],
  ['Choose the grammatically correct sentence.', 'Neither the manager nor the employees were aware of the change.', 'Neither the manager nor the employees was aware of the change.', 'Neither the manager or the employees were aware of the change.', 'Neither of the manager nor the employees were aware about the change.', 'With "neither … nor", the verb agrees with the nearer subject ("employees"); "aware of" is the correct preposition.'],
  ['Choose the sentence that is the most concise without losing meaning.', 'Please reply by Monday.', 'Please be kind enough to send us your reply on or before the day of Monday.', 'We would like you to please reply back to us by Monday if possible.', 'Your reply, which we request, should come by Monday at the latest time.', 'It keeps the full meaning in the fewest words. The others are wordy ("reply back", "on or before the day of").'],
  ['Choose the sentence that correctly expresses cause and effect.', 'Because the server crashed, the website was unavailable for two hours.', 'The website was unavailable for two hours, because of this the server crashed.', 'Because the website was unavailable, so the server crashed for two hours.', 'The server crashed, the website unavailable two hours.', 'The crash caused the outage, and the sentence says so correctly. The others reverse the cause, double the connector ("because … so") or are incomplete.'],
  ['Choose the correctly punctuated sentence.', 'The team leader, who joined last month, has already improved our process.', 'The team leader who joined last month, has already improved our process.', 'The team leader, who joined last month has already improved our process.', 'The team leader who, joined last month, has already improved our process.', 'An extra-information clause needs a comma on both sides.'],
  ['Choose the sentence that uses the correct tense.', 'I have worked here since 2022.', 'I am working here since 2022.', 'I work here since 2022.', 'I had worked here since 2022 till now.', 'An action that started in the past and continues now takes the present perfect with "since".'],
  ['Choose the most formal sentence for an email to a manager.', 'Could you please approve my leave request for 12 March?', 'Hey, approve my leave for 12 March pls.', 'I need leave on 12 March, ok?', 'Leave on 12 March. Approve.', 'It is polite and formal. The others use informal words or sound like orders.'],
  ['Choose the sentence in which the meaning is clear.', 'While I was driving to work, a dog ran across the road.', 'Driving to work, a dog ran across the road.', 'A dog ran across the road driving to work.', 'While driving to work a dog, it ran across the road.', 'In the others, it sounds as if the dog was driving (a dangling modifier).'],
  ['Choose the sentence that uses the word "affect" correctly.', 'The new policy will affect all employees.', 'The new policy will have a big affect on employees.', 'The affect of the policy was positive.', 'The policy affected on all employees.', '"Affect" is a verb; "effect" is the noun. It also takes no "on".'],
  ['Choose the grammatically correct sentence.', 'Each of the students has submitted the assignment.', 'Each of the students have submitted the assignment.', 'Each of the student has submitted the assignment.', 'Each students has submitted the assignment.', '"Each of the students" takes a singular verb, and "students" stays plural after "of the".'],
  ['Choose the sentence that best states a requirement.', 'All visitors must sign in at the reception.', 'It would be nice if visitors could maybe sign in somewhere.', 'Visitors are signing in at reception sometimes.', 'Reception signing is for visitors who want.', '"Must" states a clear requirement. The others are vague or do not express a rule.'],
  ['Choose the sentence with correct parallel structure.', 'The job requires planning, testing and documenting.', 'The job requires planning, testing and to document.', 'The job requires to plan, testing and documenting.', 'The job requires planning, to test and documentation.', 'Items in a list should have the same form: three -ing words.'],
  ['Choose the correct sentence.', 'She is one of the best programmers who have worked here.', 'She is one of the best programmer who has worked here.', 'She is one of the best programmers who has work here.', 'She is one of best programmers who worked here ever.', '"One of the best programmers" needs a plural noun, and "who" refers to the programmers, so "have".'],
  ['Choose the sentence that correctly compares two things.', 'This laptop is lighter than that one.', 'This laptop is more lighter than that one.', 'This laptop is lightest than that one.', 'This laptop is light than that one.', 'Comparing two things uses the comparative "lighter" without "more".'],
  ['Choose the sentence that best gives feedback politely.', 'The design looks good; making the text larger would help readability.', 'The design is bad because the text is tiny.', 'Text tiny. Fix.', 'Who made the text this small?', 'It notes what works and suggests a specific improvement politely.'],
  ['Choose the grammatically correct sentence.', 'If I had known about the meeting, I would have attended.', 'If I would have known about the meeting, I would attend.', 'If I knew about the meeting, I would have attend.', 'If I had knew about the meeting, I would have attended.', 'A past unreal condition uses "had + past participle" with "would have + past participle".'],
  ['Choose the sentence that uses the correct article.', 'He is an honest engineer.', 'He is a honest engineer.', 'He is honest an engineer.', 'He is the an honest engineer.', '"Honest" begins with a vowel sound (the h is silent), so it takes "an".'],
  ['Choose the sentence that avoids repetition.', 'The meeting is at 10 a.m. tomorrow.', 'The meeting is at 10 a.m. in the morning tomorrow.', 'The meeting is tomorrow at 10 a.m. morning.', 'Tomorrow morning the meeting is at 10 a.m. in the morning.', '"a.m." already means morning, so "in the morning" repeats it.'],
  ['Choose the correctly worded instruction.', 'Save your work before closing the application.', 'Before closing the application, your work should be saved by you.', 'Save before closing your work the application.', 'Closing the application, save work you before.', 'It is direct, active and in a clear order.'],
  ['Choose the grammatically correct sentence.', 'The data shows a clear rise in sales.', 'The data show a clear rise in the sales of.', 'The data showing a clear rise in sales.', 'The data shows clearly rise in sales.', 'It has a subject, a verb and a complete object. (Both "data shows" and "data show" are accepted; the other options are broken.)'],
  ['Choose the sentence that correctly reports what someone said.', 'He said that he would send the file the next day.', 'He said that he will sent the file tomorrow.', 'He said me that he would send the file.', 'He told that he would send the file the next day.', 'In reported speech, "will" becomes "would" and "tomorrow" becomes "the next day"; "said" takes no object, and "told" needs one.'],
  ['Choose the sentence that best asks for information.', 'Could you tell me when the training starts?', 'Could you tell me when does the training start?', 'Tell me when is the training starting?', 'When the training starts, could you tell?', 'In an indirect question, the word order is like a statement: "when the training starts".'],
  ['Choose the sentence that uses pronouns and prepositions correctly.', 'Between you and me, the plan needs more work.', 'Between you and I, the plan needs more work.', 'Between me and you, the plan need more work.', 'Among you and me, the plan needs more work.', '"Between" takes the object pronoun "me"; "among" is for more than two people.'],
  ['Choose the sentence that uses "fewer" or "less" correctly.', 'There were fewer errors in this version.', 'There were less errors in this version.', 'There was fewer error in this version.', 'There were lesser errors in this version.', '"Fewer" is used with things you can count, such as errors.'],
];
