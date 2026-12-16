/**
 * A page for each reading assignment (lib/course.js), with the topics it covers and their links.
 */
const { assignments, topicTitle } = require('../../lib/course.js');

module.exports = assignments.filter(a => a.kind === 'reading').map(a => {
  const topics = a.topics.map(topicTitle);
  return {
    number: a.number,
    numberStr: a.numberStr,
    title: topics.length ? `${a.name}: ${topics.join(' + ')}` : a.name,
    readingDisplay: a.name,
    link: a.link,
    topics,
    topicSlugs: a.topics
  };
});
