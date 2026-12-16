/**
 * A page for each exam in the schedule and each practice packet (lib/course.js). Exam documents aren't in the
 * course data, so an exam page says its materials come after the exam; a packet links its document and,
 * once posted, its solutions.
 */
const { course, assignments } = require('../../lib/course.js');

function googleLinks(link) {
  const document = link.match(/^https:\/\/docs\.google\.com\/document\/d\/([A-Za-z0-9_-]+)/);
  const driveFile = link.match(/^https:\/\/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/);
  return {
    copyLink: document ? `https://docs.google.com/document/d/${document[1]}/copy` : '',
    previewLink: document ? `https://docs.google.com/document/d/${document[1]}/preview`
      : driveFile ? `https://drive.google.com/file/d/${driveFile[1]}/preview` : ''
  };
}

function weekdayDate(iso) {
  const [year, month, day] = iso.split('-').map(Number);
  const weekday = new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' });
  return `${weekday} ${iso.slice(5, 7)}/${iso.slice(8, 10)}`;
}

const exams = course.exams.map((exam, i) => {
  const number = String(i + 1).padStart(2, '0');
  return {
    title: exam.name, slug: `exam_${number}`, number, isPractice: false, date: weekdayDate(exam.date),
    link: '', copyLink: '', previewLink: '', solutionsLink: '', relatedSlug: `practice_packet_${number}`, submissionLink: ''
  };
});

const packets = assignments.filter(a => a.kind === 'packet').map(a => ({
  title: a.name, slug: `practice_packet_${a.numberStr}`, number: a.numberStr, isPractice: true,
  date: a.due ? weekdayDate(a.due) : '',
  link: a.link, ...googleLinks(a.link), solutionsLink: a.solution, relatedSlug: `exam_${a.numberStr}`, submissionLink: ''
}));

module.exports = [...exams, ...packets];
