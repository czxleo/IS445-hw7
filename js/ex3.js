const studentList = [
  {
    firstName: "Allan",
    lastName: "Able",
    scores: [95, 85, 92, 98]
  },
  {
    firstName: "Amy",
    lastName: "Alexander",
    scores: [80, 88, 100]
  },
  {
    firstName: "Betty",
    lastName: "Barns",
    scores: [70, 80, 90, 100]
  },
  {
    firstName: "Bob",
    lastName: "Bones",
    scores: [75, 85, 95, 85]
  },
  {
    firstName: "Cindy",
    lastName: "Chase",
    scores: [95, 90, 92, 98]
  },
  {
    firstName: "Charles",
    lastName: "Chips",
    scores: [88, 99, 90]
  }
];

const getMinimum = (scores) =>
  scores.reduce((smallest, score) =>
    score < smallest ? score : smallest
  );

const getMaximum = (scores) =>
  scores.reduce((largest, score) =>
    score > largest ? score : largest
  );

const getAverage = (scores) =>
  scores.reduce((total, score) => total + score, 0) / scores.length;

const cLastNameResults = studentList
  .filter((student) => student.lastName.startsWith("C"))
  .map((student) => ({
    firstName: student.firstName,
    lastName: student.lastName,
    min: getMinimum(student.scores),
    max: getMaximum(student.scores),
    average: getAverage(student.scores)
  }));

console.log(cLastNameResults);