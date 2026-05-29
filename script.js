document.addEventListener('DOMContentLoaded', () => {
  const hostingValue = document.getElementById('metric-hosting');
  const securityValue = document.getElementById('metric-security');

  let hosting = 0;
  let security = 0;

  const updateCounts = () => {
    hosting = Math.min(hosting + 1, 3);
    security = Math.min(security + 1, 4);

    hostingValue.textContent = hosting;
    securityValue.textContent = security;

    if (hosting < 3 || security < 4) {
      requestAnimationFrame(updateCounts);
    }
  };

  updateCounts();
});
