# Vercel Speed Insights Integration

## Overview

Vercel Speed Insights has been successfully installed and configured for this Express.js backend project. 

**Important Note**: Speed Insights is a **frontend performance monitoring tool** that tracks Web Vitals (LCP, FID, CLS, TTFB, FCP). It is designed to monitor client-side performance metrics from the browser.

## What Was Installed

- **Package**: `@vercel/speed-insights` (v2.0.0)
- **Files Created**: 
  - `middleware/speedInsights.js` - Custom middleware to inject Speed Insights into HTML responses

## Integration Approach

Since this is primarily a **backend Express API server**, the integration uses a middleware approach that automatically injects the Speed Insights tracking script into any HTML content served by this backend.

### How It Works

1. The `speedInsights` middleware intercepts all responses
2. If the response is HTML content, it injects the Speed Insights initialization script
3. The script is inserted before the closing `</body>` tag (or `</html>` tag as fallback)
4. This approach works for any HTML pages this server might serve

## Files Modified

1. **server.js**
   - Added import for `speedInsights` middleware
   - Registered middleware in the Express app pipeline
   - Middleware is placed early to capture all HTML responses

2. **middleware/speedInsights.js** (New File)
   - Custom middleware that injects Speed Insights script
   - Only affects HTML responses (doesn't impact JSON API responses)
   - Uses the CDN-hosted version of Speed Insights for browser compatibility

## Usage Scenarios

### For API-Only Mode
If this backend is serving only JSON APIs (which appears to be the primary use case based on the code), Speed Insights won't have much effect since it only monitors HTML pages. In this case, **Speed Insights should be added to your frontend application** instead.

### For HTML Content
If this backend serves HTML pages (e.g., when the `../frontend/dist` directory exists), Speed Insights will automatically track performance metrics for those pages.

## Enabling Speed Insights in Vercel Dashboard

Before Speed Insights will collect data, you need to:

1. Go to your project in the Vercel Dashboard
2. Navigate to the "Speed Insights" tab
3. Click "Enable Speed Insights"
4. Deploy your application

After deployment, Vercel will add the required routes (`/_vercel/speed-insights/*`) and data collection will begin.

## Environment Variables

No additional environment variables are required. The Speed Insights script automatically detects the Vercel deployment context.

## Frontend-Specific Integration

If you have a separate frontend application (as indicated by the code comments mentioning "Frontend is deployed separately on Vercel"), you should add Speed Insights directly to that application using the framework-specific integration:

### For React:
```javascript
import { SpeedInsights } from '@vercel/speed-insights/react';

function App() {
  return (
    <>
      <YourApp />
      <SpeedInsights />
    </>
  );
}
```

### For Next.js:
```javascript
// In your root layout (app/layout.tsx)
import { SpeedInsights } from '@vercel/speed-insights/next';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
```

## Verification

After deployment to Vercel:
1. Visit your application in a browser
2. Open Developer Tools → Network tab
3. Look for requests to `/_vercel/speed-insights/*`
4. Check the Vercel Dashboard → Speed Insights tab for collected metrics

## Performance Impact

- Script size: ~2KB (gzipped)
- Asynchronous loading: No blocking of page rendering
- Sampling: Can be configured to reduce data collection overhead

## References

- [Speed Insights Quickstart](https://vercel.com/docs/speed-insights/quickstart)
- [Speed Insights Configuration](https://vercel.com/docs/speed-insights/package)
- [Speed Insights API Documentation](https://vercel.com/docs/speed-insights/api)
