const interns = [
  {
    name: "Celestine",
    scores: { task_1: 7, task_2: 10, task_3: 10, task_4: 9, task_5: 10 },
  },
  {
    name: "Vanessa",
    scores: { task_1: 10, task_2: 10, task_3: 10, task_4: 10, task_5: 10 },
  },
  {
    name: "Mercy",
    scores: { task_1: 10, task_2: 10, task_3: 10, task_4: 10, task_5: 9 },
  },
  {
    name: "Lauretta",
    scores: { task_1: 10, task_2: 8, task_3: 7, task_4: 6, task_5: 8 },
  },
  {
    name: "Stephen",
    scores: { task_1: 8, task_2: 8, task_3: 8, task_4: 8, task_5: 10 },
  },
];

const averageScores = (student) => {
  let scores = Object.values(student.scores);
  let totalScores = scores.reduce((sum, score) => sum + score, 0);
  return totalScores / scores.length;
};

interns.forEach((student) => {
  console.log(
    `${student.name}'s average task score: ${averageScores(student)}`
  );
});