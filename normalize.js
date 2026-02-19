function normalize(lesson) {

  let name = lesson.name;
  let first = name[0].toUpperCase();
  let rest = name.slice(1).toLowerCase();
  lesson.name = first + rest;

  lesson.description = lesson.description.toLowerCase();
}

let lesson = {
  name: 'у цыган УКРАЛИ ИШАКА',
  description: 'ЧтО Будут ДУЛаТЬ'
};

console.log('До:', lesson);

normalize(lesson);

console.log('После:', lesson);
