
function calculateCap(){
  const current = parseFloat(document.getElementById('currentRent').value) || 0;
  const proposed = parseFloat(document.getElementById('proposedRent').value) || 0;
  const allowedPct = parseFloat(document.getElementById('allowedPctInput').value) || 0;
  if(!current){ alert('Enter current legal rent'); return; }

  const allowedAmt = +(current * (allowedPct/100)).toFixed(2);
  const proposedPct = current ? +(((proposed - current)/current)*100).toFixed(2) : 0;
  const proposedAmt = +(proposed - current).toFixed(2);

  document.getElementById('calcAllowedPct').textContent = allowedPct + '%';
  document.getElementById('calcAllowedAmt').textContent = allowedAmt.toFixed(2);
  document.getElementById('calcProposedPct').textContent = (proposedPct||0) + '%';
  document.getElementById('calcProposedAmt').textContent = (proposedAmt||0).toFixed(2);

  const statusEl = document.getElementById('calcStatus');
  if(proposedPct <= allowedPct) {
    statusEl.textContent = 'Result: COMPLIANT';
  } else {
    statusEl.textContent = 'Result: OVER CAP';
  }
  document.getElementById('calcResult').hidden = false;

  document.getElementById('statusBadge').textContent = proposedPct <= allowedPct ? 'COMPLIANT' : 'OVER CAP';
  document.getElementById('allowedPct').textContent = allowedPct + '%';
  document.getElementById('proposedPct').textContent = (proposedPct||0) + '%';
  document.getElementById('heroResult').hidden = false;
}

function quickCheck(){
  document.getElementById('currentRent').value = 1200;
  document.getElementById('proposedRent').value = 1248;
  document.getElementById('allowedPctInput').value = 4.0;
  calculateCap();
}

function submitMediation(){
  alert('Mediation request submitted (demo).');
}
