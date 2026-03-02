let students = [
{ id: 1, name: "Nguyên Văn A", score: 8.5, gender: "Nam" },
{ id: 2, name: "Trân Thị B", score: 4.2, gender: "Nữ" },
{ id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
{ id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
{ id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" }
];

const nuGiamDan = (students) => {
    return students.filter(student => student.gender === "Nữ").sort((a, b) => b.score - a.score);
}
console.log("Sinh viên nữa giảm dần: ");
console.log(nuGiamDan(students));

function sinhViendatyeucau(students) {
  return students
    .filter(student => student.score >= 5)
    .map(student => student.name);
}
console.log("Sinh viên đạt yêu cầu :");
console.log(sinhViendatyeucau(students));

function thongketrungbinh(students) {
  let maleStudents = students.filter(student => student.gender === "Nam");

  let total = maleStudents.reduce((sum, student) => sum + student.score, 0);

  return (total / maleStudents.length).toFixed(1);
}

console.log("Thống kê trung bình nam:");
console.log(thongketrungbinh(students));


