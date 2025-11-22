let jsonData = '{"nombre":"Luis","edad":20,"ciudad":"Lima"}';
let obj = JSON.parse(jsonData);
obj.edad = 25;
let jsonActualizado = JSON.stringify(obj);
console.log(jsonActualizado);
