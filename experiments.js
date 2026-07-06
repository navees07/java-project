

function average(scores) {
  return scores.reduce((sum, s) => sum + s, 0) / scores.length;
}

function letterGrade(avg) {
  if (avg >= 90) return "A";
  if (avg >= 80) return "B";
  if (avg >= 70) return "C";
  if (avg >= 60) return "D";
  return "F";
}

function buildReport(students) {
  
  const report = students.map((student) => {
    const avg = average(student.scores);
    return {
      name: student.name,
      city: student.city,
      average: avg,
      grade: letterGrade(avg),
    };
  });

  return report;
}

function printClassSummary(students) {
  const report = buildReport(students);

  console.log("=== Class Summary ===\n");

  // Per-student lines
  report.forEach(({ name, city, average, grade }) => {
    console.log(
      `${name.padEnd(15)} | ${city.padEnd(15)} | Avg: ${average
        .toFixed(1)
        .padStart(5)} | Grade: ${grade}`
    );
  });

  
  const honorRollCount = report.filter((s) => s.average >= 85).length;

  const classAverage =
    report.reduce((sum, s) => sum + s.average, 0) / report.length;

  
  const topStudent = report.reduce((top, s) =>
    s.average > top.average ? s : top
  );

  console.log("\n--- Stats ---");
  console.log(`Honor roll students (avg >= 85): ${honorRollCount}`);
  console.log(`Class average: ${classAverage.toFixed(1)}`);
  console.log(`Top student: ${topStudent.name} (${topStudent.average.toFixed(1)})`);
}


const students = [
  { name: "Navees", city: "Landi Kotal", scores: [92, 88, 95] },
  { name: "Bilal Khan", city: "Lahore", scores: [78, 82, 75] },
  { name: "Ronaldo", city: "Madrid", scores: [85, 90, 88] },
  { name: "Virat Kohli", city: "Fazia Colony", scores: [60, 55, 70] },
];

printClassSummary(students);

module.exports = { average, letterGrade, buildReport, printClassSummary };