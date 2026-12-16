// The one reader of the course: src/_data/course.json, the export Bill's Editor writes for this site
// (`ai2ai site cse-40124` in billding-blocks). Every page's data is a view of it; nothing here is typed by hand.
//
// course.json: course (name, title, term, meets, site), staff, sections (each a unit or named section with its
// days: lecture | exam | event | off, the topic's slug and title, ids due), topics (title, unit, resources by
// slug), assignments (id, kind, title, due, link, solution, topics), exams.
const course = require('../src/_data/course.json');

const WEEKDAYS = { M: 'Monday', T: 'Tuesday', W: 'Wednesday', R: 'Thursday', F: 'Friday' };

// "2027-01-11", "Mon" -> "Mon 01/11", as the schedule shows a day.
function shortDate(iso, weekday) {
  const [, month, day] = iso.split('-');
  return `${weekday} ${month}/${day}`;
}

// Each kind of assignment has its own page, numbered by its id (hw-03 -> homework_03.html); a project
// links wherever its link says (project.html#proposal).
const PAGES = { notebook: 'homework', reading: 'reading', packet: 'practice_packet' };
const LABELS = { notebook: 'caution', document: 'caution', reading: 'primary', packet: 'success', project: 'danger' };

function numberOf(a) {
  const match = a.id.match(/(\d+)$/);
  return match ? parseInt(match[1], 10) : null;
}

const assignments = course.assignments.map(a => {
  const number = numberOf(a);
  const page = PAGES[a.kind] && number !== null ? `${PAGES[a.kind]}_${String(number).padStart(2, '0')}.html` : '';
  return {
    id: a.id,
    kind: a.kind,
    number,
    numberStr: number === null ? '' : String(number).padStart(2, '0'),
    name: a.title,
    due: a.due || '',
    link: a.link || '',
    solution: a.solution || '',
    topics: a.topics || [],
    page,
    href: page || a.link || '',
    label: LABELS[a.kind]
  };
});
const assignmentById = new Map(assignments.map(a => [a.id, a]));

const schedule = course.sections.map(section => ({
  name: section.name,
  unit: section.unit || null,
  days: section.days.map(day => ({
    date: shortDate(day.date, day.weekday),
    iso: day.date,
    kind: day.kind,
    topic: day.topic || '',
    title: day.title || '',
    due: (day.due || []).map(id => assignmentById.get(id))
  }))
}));

// Each topic's links, by slug, as the resource lists show them.
const resources = Object.fromEntries(Object.entries(course.topics).map(([slug, topic]) => [
  slug,
  topic.resources.map(r => ({ name: r.title, type: r.kind, link: r.link, primary: !!r.primary, student: r.credit || '' }))
]));

function topicTitle(slug) {
  return course.topics[slug] ? course.topics[slug].title : slug;
}

// Office hours by day, "1:00 PM - 5:00 PM | 350 Fitz", as the logistics and the office-hours calendar show them.
function officeHours(person) {
  return Object.fromEntries((person.hours || []).map(h => [h.day, h.room ? `${h.time} | ${h.room}` : h.time]));
}

function personView(person) {
  return { name: person.name, netid: person.netid, level: person.title || '', github: person.github || '', office_hours: officeHours(person) };
}

const instructor = course.staff.find(p => p.role === 'instructor');
const [termName, termYear] = course.course.term.name.split(' ');
const meets = course.course.meets || {};
const semesterInfo = {
  Instructor: instructor ? personView(instructor) : null,
  TAs: Object.fromEntries(course.staff.filter(p => p.role === 'ta').map(p => [p.netid, personView(p)])),
  Term: termName,
  Year: termYear,
  class_location: meets.room || '',
  class_times: Object.fromEntries([...(meets.days || '')].map(d => [WEEKDAYS[d], meets.time || '']))
};

module.exports = { course, schedule, assignments, assignmentById, resources, topicTitle, semesterInfo };
