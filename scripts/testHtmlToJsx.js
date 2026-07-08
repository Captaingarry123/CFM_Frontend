const { htmlStringToJsx } = require('./htmlStringToJsx.js');

const sample = `<div class="card"><div class="ch"><h3><i class="fa-solid fa-chart-line"></i> Dashboard</h3><div class="ca"></div></div>
<div style="padding:20px 22px"><p>Hi</p></div></div>`;
console.log(htmlStringToJsx(sample));
