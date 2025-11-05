export const fetchPageSpeedData = async (url, apiKey) => {
  const api = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${url}&key=${apiKey}`;

  try {
    const response = await fetch(api);
    const data = await response.json();

    // ✅ Full API response log (for debugging)
   // console.log(`📡 API response for ${url}:`, data);

    const lighthouse = data?.lighthouseResult;

    if (!lighthouse || !lighthouse.categories) {
      console.warn(`⚠️ Lighthouse data missing for ${url}`);
      return { seo: 'N/A', speed: 'N/A' };
    }

    const seoRaw = lighthouse.categories.seo?.score;
    const speedRaw = lighthouse.categories.performance?.score;

    // ✅ Return 'N/A' if score is missing, else round to percentage
    return {
      seo: typeof seoRaw === 'number' ? Math.round(seoRaw * 100) : 'N/A',
      speed: typeof speedRaw === 'number' ? Math.round(speedRaw * 100) : 'N/A',
    };
  } catch (error) {
    console.error(`❌ Failed to fetch PageSpeed data for ${url}:`, error);
    return { seo: 'N/A', speed: 'N/A' };
  }
};
