function is(company1, company2) {

  if (company1.name !== company2.name) {
    return 'не правельно';
  }

  if (company1.state !== company2.state) {
    return 'не правельно';
  }

  if (company1.website !== company2.website) {
    return 'не правельно';
  }

  return 'правельно';
}


let c1 = { name: 'Hexlet', state: 'published', website: 'https://hexlet.io' };
let c2 = { name: 'Hexlet', state: 'published', website: 'https://hexlet.io' };
let c3 = { name: 'Google', state: 'published', website: 'https://google.com' };

console.log(is(c1, c2)); 
console.log(is(c1, c3)); 
