const fs = require('fs');
let c = fs.readFileSync('client/src/pages/admin/ManageMenu.jsx', 'utf8');
c = c.replace('<option value="egg">Egg</option>', '<option value="chinese">Chinese</option>');
fs.writeFileSync('client/src/pages/admin/ManageMenu.jsx', c);
