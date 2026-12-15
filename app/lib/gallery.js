
export async function getGalleryImages() {
  try {
    const apiUrl = process.env.MEDIA_API_URL;
    const websiteCode = process.env.WEBSITE_CODE;
    const domain = process.env.NEXT_PUBLIC_WEBSITE_DOMAIN;

    if (!apiUrl || !websiteCode || !domain) {
      console.error("Gallery configuration missing");
      return [];
    }

    const requestUrl = new URL(apiUrl);
    requestUrl.searchParams.set("websiteCode", websiteCode);
console.log("Request URL:", requestUrl.toString());
    const domainUrl = new URL(
      domain.includes("://") ? domain : `https://${domain}`
    );

    const response = await fetch(requestUrl.toString(), {
      method: "GET",
      headers: {
        Origin: `https://${domainUrl.hostname}`,
      },
      cache: "no-store",
    });

    const data = await response.json();

    console.log("API STATUS:", response.status);
    console.log("API RESPONSE:", data);

    if (!response.ok || data.success !== true) {
      console.error("Website validation failed:", data.message);
      return [];
    }

    if (!Array.isArray(data.media)) {
      return [];
    }

    return data.media.map((item) => ({
      id: item.id,
      filename: item.filename,
   url: `https://access.wakeupsolution.in/api/public/media/${item.id}`,
    }));

  } catch (error) {
    console.error("Gallery fetch error:", error);
    return [];
  }
}
