document.addEventListener('DOMContentLoaded', () => {
  const tbody = document.getElementById('metricRows');
  const all = Object.keys(localStorage)
    .filter(k => k.startsWith('leo_metric_') && k !== 'leo_metric_log')
    .sort();
  tbody.innerHTML = all.length ? all.map(k => `<tr><td>${k.replace('leo_metric_','')}</td><td>${localStorage.getItem(k)}</td></tr>`).join('') : '<tr><td colspan="2">Ainda não há eventos registrados neste navegador.</td></tr>';
  const log = JSON.parse(localStorage.getItem('leo_metric_log') || '[]').reverse().slice(0,30);
  document.getElementById('recentEvents').innerHTML = log.length ? log.map(x=>`<tr><td>${new Date(x.at).toLocaleString('pt-BR')}</td><td>${x.event}</td><td>${x.label}</td><td>${x.page}</td></tr>`).join('') : '<tr><td colspan="4">Sem eventos recentes.</td></tr>';
});
