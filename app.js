//rest, spread

const girls=['anna','rose','alexa','kim','naomi']
console.log(girls[0]);

const[,a]=girls

console.log(a);

const boys=['Jack','bill','steve','marc']

const mixed=[...girls,...boys]
console.log(mixed);

const letters="Alex"
console.log(...letters);

