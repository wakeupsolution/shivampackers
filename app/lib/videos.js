
export async function getGalleryVideos() {
  try {
    const apiUrl = process.env.VIDEOS_API_URL;
    const websiteCode = process.env.WEBSITE_CODE;
    const domain = process.env.WEBSITE_DOMAIN;

    if (!apiUrl || !websiteCode || !domain) {
      console.error("Video configuration missing");
      return [];
    }

    const requestUrl = new URL(apiUrl);
    requestUrl.searchParams.set("websiteCode", websiteCode);

    const websiteDomain = new URL(
      domain.includes("://") ? domain : `https://${domain}`
    ).hostname;

    console.log("VIDEO REQUEST URL:", requestUrl.toString());

    const response = await fetch(requestUrl.toString(), {
      method: "GET",
      headers: {
        Origin: `https://${websiteDomain}`,
        Accept: "application/json",
      },
      cache: "no-store",
    });

    // Read response as text first
    const responseText = await response.text();

    console.log("VIDEO STATUS:", response.status);
    console.log(
      "VIDEO CONTENT TYPE:",
      response.headers.get("content-type")
    );
    console.log("VIDEO RESPONSE:", responseText.slice(0, 1000));

    if (!response.ok) {
      console.error("Video API failed:", response.status);
      return [];
    }

    const contentType =
      response.headers.get("content-type") || "";

    if (!contentType.includes("application/json")) {
      console.error("Video API returned HTML instead of JSON");
      return [];
    }

    const data = JSON.parse(responseText);

    if (data.success !== true || !Array.isArray(data.videos)) {
      console.error("Invalid video response:", data);
      return [];
    }

    return data.videos;

  } catch (error) {
    console.error("Video fetch error:", error);
    return [];
  }
}
