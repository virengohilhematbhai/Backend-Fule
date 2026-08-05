/**
 * Speed Insights Middleware
 * 
 * This middleware injects Vercel Speed Insights script into HTML responses.
 * Speed Insights is a frontend performance monitoring tool that tracks Web Vitals.
 * 
 * Note: This is only useful if your Express server serves HTML content.
 * For API-only backends, Speed Insights should be added to the frontend application.
 */

const injectSpeedInsights = (req, res, next) => {
  // Only inject into HTML responses
  const originalSend = res.send;

  res.send = function (data) {
    // Check if response is HTML
    const contentType = res.get('Content-Type');
    
    if (contentType && contentType.includes('text/html') && typeof data === 'string') {
      // Inject Speed Insights script before closing </body> tag
      const speedInsightsScript = `
    <script type="module">
      import { injectSpeedInsights } from 'https://cdn.jsdelivr.net/npm/@vercel/speed-insights@1/dist/index.mjs';
      injectSpeedInsights();
    </script>`;
      
      // Insert before closing body tag if it exists
      if (data.includes('</body>')) {
        data = data.replace('</body>', `${speedInsightsScript}\n  </body>`);
      } else if (data.includes('</html>')) {
        // Fallback: insert before closing html tag
        data = data.replace('</html>', `${speedInsightsScript}\n</html>`);
      }
    }

    originalSend.call(this, data);
  };

  next();
};

module.exports = injectSpeedInsights;
