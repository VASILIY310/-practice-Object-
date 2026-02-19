function getDomainInfo(url) {

  let scheme = 'http';
  let name = url;

  if (url.startsWith('https://')) {
    scheme = 'https';
    name = url.slice(8);
  }
  else if (url.startsWith('http://')) {
    scheme = 'http';
    name = url.slice(7);
  }

  let result = {
    scheme: scheme,
    name: name
  };

  return result;
}

console.log(getDomainInfo('yandex.ru'));
console.log(getDomainInfo('https://hexlet.io'));
console.log(getDomainInfo('http://google.com'));