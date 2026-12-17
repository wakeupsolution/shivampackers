export async function getGalleryVideos() {
  try {
    const apiUrl = process.env.MEDIA_API_URL;
    const websiteCode = process.env.WEBSITE_CODE;
    const domain = process.env.WEBSITE_DOMAIN;

    if (!apiUrl || !websiteCode || !domain) {
      console.error("Video configuration missing");
      return [];
    }

    const requestUrl = new URL(
      apiUrl.replace(/\/media\/?$/, "/videos")
    );

    requestUrl.searchParams.set("websiteCode", websiteCode);

    const websiteDomain = new URL(
      domain.includes("://") ? domain : `https://${domain}`
    ).hostname;

    const response = await fetch(requestUrl.toString(), {
      method: "GET",
      headers: {
        Origin: `https://${websiteDomain}`
      },
      cache: "no-store"
    });

    const data = await response.json();

    if (!response.ok || data.success !== true) {
      console.error("Video API error:", data.message);
      return [];
    }

    return Array.isArray(data.videos) ? data.videos : [];

  } catch (error) {
    console.error("Video fetch error:", error);
    return [];
  }
}