// Example 1
const numbers = [1, 2, 3, 4, 5];

const squares = numbers.map(square);
const cubes = numbers.map(cube);

console.log(cubes);

function square(element){
  return Math.pow(element , 2);
}
function cube(element){
  return Math.pow(element , 3);
}

// Example 2

const students = ['Tasin', 'Sakib', 'Rahim', 'Riya', 'Siham'];

const studentsUpper = students.map(upperCase);
const studentsLower = students.map(lowerCase);


console.log(studentsLower);

function upperCase(element){
  return element.toUpperCase();
};
function lowerCase(element){
  return element.toLowerCase();
}

// Example 3

const dates = ['2003-8-19', '2009-4-22', '2022-5-23', '2023-3-18', '2020-9-21'];

const formattedDates = dates.map(formatDates);

console.log(formattedDates);

function formatDates(element){
  const parts = element.split('-');
  return`${parts[1]}/${parts[2]}/${parts[0]}`;
}