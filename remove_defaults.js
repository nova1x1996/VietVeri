const fs = require('fs');
const file = 'src/components/admin/CreateEntityModal.tsx';
let content = fs.readFileSync(file, 'utf8');
content = content.replace(/ defaultValue="[^"]*"/g, '');
fs.writeFileSync(file, content);
console.log("Successfully removed all defaultValue attributes.");
