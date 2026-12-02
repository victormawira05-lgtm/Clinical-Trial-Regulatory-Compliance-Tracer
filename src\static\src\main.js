import { invoke } from '@forge/bridge';

document.getElementById('root').innerHTML = '<h2>Loading...</h2>';

invoke('getTraceability').then((data) => {
  const root = document.getElementById('root');
  if (data.error) {
    root.innerHTML = '<h2>Error: ' + data.error + '</h2>';
    return;
  }
  const rows = data.requirements.map(r => 
    `<tr><td>${r.id}</td><td>${r.title}</td><td>${r.standard}</td><td>${r.status}</td></tr>`
  ).join('');
  
  root.innerHTML = `
    <h1>Compliance Traceability Matrix</h1>
    <h2>Coverage: ${data.coverage}% | Orphans: ${data.orphans} | Total: ${data.total}</h2>
    <table border="1" cellpadding="8"><tr><th>ID</th><th>Title</th><th>Standard</th><th>Status</th></tr>${rows}</table>
  `;
}).catch((e) => {
  document.getElementById('root').innerHTML = '<h2>Failed to load: ' + (e.message || JSON.stringify(e)) + '</h2><pre>' + JSON.stringify(e, null, 2) + '</pre>';
  console.log('INVOKE FAILED:', e);
});
