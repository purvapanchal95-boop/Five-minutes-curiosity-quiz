// Offline sample courses. Format: q, options (4), answer (index), why.
const Q = (q, options, answer, why) => ({ q, options, answer, why });
export const COURSES = [
  { id: 'animals', cat: 'Nature', art: 'bee', name: 'Animal Quick Facts', sub: 'Bees, giraffes and more', qs: [
    Q('What does a bee use to fly?', ['Sea', 'Wings', 'Jump', 'Hat'], 1, 'Bees beat their wings about 230 times per second.'),
    Q('How tall can a giraffe grow?', ['1 m', '2 m', 'Up to 5.5 m', '10 m'], 2, 'Giraffes are the tallest land animals.'),
    Q('How many hearts does an octopus have?', ['1', '2', '3', '8'], 2, 'Two serve the gills, one serves the body.') ] },
  { id: 'space', cat: 'Science', art: 'planet', name: 'Space in 5 Minutes', sub: 'Planets and stars', qs: [
    Q('Which planet is the Red Planet?', ['Venus', 'Mars', 'Jupiter', 'Mercury'], 1, 'Iron oxide gives Mars its colour.'),
    Q('What is at the centre of our solar system?', ['Earth', 'The Moon', 'The Sun', 'Saturn'], 2, 'The Sun holds over 99% of the mass.'),
    Q('Which planet has the most visible rings?', ['Saturn', 'Mars', 'Earth', 'Mercury'], 0, 'Saturn’s rings are mostly ice.') ] },
  { id: 'writing', cat: 'Writing', art: 'pen', name: 'Sharper Writing', sub: 'Grammar and style', qs: [
    Q('Which is correct?', ['Their going home', 'They’re going home', 'There going home', 'Theyre going home'], 1, 'They’re means “they are”.'),
    Q('What is a noun?', ['An action', 'A describing word', 'A person, place or thing', 'A joining word'], 2, 'Nouns name people, places, things or ideas.'),
    Q('Which is a complete sentence?', ['Running fast', 'Because of rain', 'She laughed.', 'Under the bridge'], 2, 'A sentence needs a subject and a verb.') ] },
  { id: 'history', cat: 'History', art: 'pyramid', name: 'History Snacks', sub: 'Big moments, fast', qs: [
    Q('Who built the pyramids of Giza?', ['Romans', 'Ancient Egyptians', 'Vikings', 'Greeks'], 1, 'Built about 4,500 years ago as royal tombs.'),
    Q('The Great Wall is in which country?', ['Japan', 'India', 'China', 'Peru'], 2, 'Parts date back over 2,000 years.'),
    Q('Which city was buried by Mount Vesuvius?', ['Athens', 'Pompeii', 'Carthage', 'Sparta'], 1, 'The 79 AD eruption preserved Pompeii in ash.') ] },
];
export const ALL_CATS = ['Science', 'Nature', 'Writing', 'History', 'Technology', 'Geography', 'Food', 'Music'];
export const CAT_ART = { Science: 'planet', Nature: 'bee', Writing: 'pen', History: 'pyramid', Technology: 'chip', Geography: 'globe', Food: 'apple', Music: 'music' };
