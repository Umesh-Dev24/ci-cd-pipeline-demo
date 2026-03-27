// ── Counter animation ──
function animateCounter(el, target) {
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current >= target) clearInterval(timer);
  }, 20);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.metric-num').forEach(el => {
        animateCounter(el, parseInt(el.dataset.target));
      });
      observer.disconnect();
    }
  });
}, { threshold: 0.4 });

const metricsSection = document.querySelector('.metrics-row');
if (metricsSection) observer.observe(metricsSection);

// ── Terminal log simulation ──
const logs = [
  { cls: 'log-step',  text: '▶ Workflow triggered: push to main (commit: a3f91b2)' },
  { cls: 'log-info',  text: '  ⬇ Checking out repository...' },
  { cls: 'log-ok',    text: '  ✔ Checkout complete' },
  { cls: 'log-info',  text: '  📦 Installing dependencies (npm ci)...' },
  { cls: 'log-ok',    text: '  ✔ Dependencies installed (142 packages)' },
  { cls: 'log-info',  text: '  🔨 Running build (npm run build)...' },
  { cls: 'log-ok',    text: '  ✔ Build successful → dist/ (2.4 MB)' },
  { cls: 'log-step',  text: '▶ Stage: Test' },
  { cls: 'log-info',  text: '  🧪 Running test suite (Jest)...' },
  { cls: 'log-ok',    text: '  ✔ 24 tests passed, 0 failed' },
  { cls: 'log-step',  text: '▶ Stage: Security Scan' },
  { cls: 'log-info',  text: '  🔒 Running npm audit...' },
  { cls: 'log-ok',    text: '  ✔ No critical vulnerabilities found' },
  { cls: 'log-step',  text: '▶ Stage: Deploy → AWS' },
  { cls: 'log-info',  text: '  ☁  Syncing to s3://deployflow-prod...' },
  { cls: 'log-ok',    text: '  ✔ S3 sync complete (47 files uploaded)' },
  { cls: 'log-info',  text: '  🔄 Invalidating CloudFront cache (E3X9K2L...)' },
  { cls: 'log-ok',    text: '  ✔ CloudFront invalidation complete' },
  { cls: 'log-step',  text: '▶ Stage: Deploy → Azure' },
  { cls: 'log-info',  text: '  🌐 Deploying to Azure Static Web Apps...' },
  { cls: 'log-ok',    text: '  ✔ Azure deployment successful' },
  { cls: 'log-ok',    text: '' },
  { cls: 'log-ok',    text: '🎉 Pipeline complete in 1m 42s — deployed to production!' },
];

const terminalBody = document.getElementById('terminal-output');
let logIndex = 0;

function printNextLine() {
  if (logIndex >= logs.length) {
    setTimeout(() => {
      terminalBody.innerHTML = '';
      logIndex = 0;
      printNextLine();
    }, 4000);
    return;
  }
  const { cls, text } = logs[logIndex++];
  const span = document.createElement('span');
  span.className = `log-line ${cls}`;
  span.textContent = text || '\u00A0';
  terminalBody.appendChild(span);
  terminalBody.scrollTop = terminalBody.scrollHeight;
  setTimeout(printNextLine, 280);
}

// Start terminal after short delay
setTimeout(printNextLine, 800);
