// 1st
function repeat(n, action) {
  for (let i = 0; i < n; i++) {
    action(i);
  }
}

// repeat(3, console.log);

// 2nd
let labels = [];
repeat(5, i => {
  labels.push(`Unit ${i + 1}`);
});
console.log(labels);
// → ["Unit 1", "Unit 2", "Unit 3", "Unit 4", "Unit 5"]

// 1st + 2nd
// function repeat(n) {
//   for (let i = 0; i < n; i++) {
//     // Arrow function directly here
//     labels.push(`Unit ${i + 1}`);
//   }
// }
// repeat(5);
