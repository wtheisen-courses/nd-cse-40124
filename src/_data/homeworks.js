/**
 * Homework pages: one for every notebook assignment. The notebook link opens a Colab copy; a homework
 * without a link yet shows "Notebook link not yet available".
 * Preview: commit static/homeworks/homeworkNN/homeworkNN-{light,dark}.html (scripts/render_notebook_preview.py).
 */
const { assignments } = require('../../lib/course.js');
const { studentCopyLink, previewBaseFor } = require('../../lib/coursework.js');

module.exports = assignments.filter(a => a.kind === 'notebook').map(a => {
  const assignmentName = `homework${a.numberStr}`;
  const { link, opensCopy } = studentCopyLink(a.link);
  return {
    number: a.number,
    numberStr: a.numberStr,
    assignmentName,
    assignmentDisplay: `Homework ${a.numberStr}`,
    title: a.name,
    link,
    opensCopy,
    canvasLink: '',
    previewBase: previewBaseFor('homeworks', assignmentName)
  };
});
