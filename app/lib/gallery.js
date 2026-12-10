
export async function getGalleryImages() {
  try {
    const apiUrl = process.env.MEDIA_API_URL;
    console.log("apiUrl", apiUrl);
    if (!apiUrl) {
      console.error("MEDIA_API_URL is missing");
      return [];
    }

    const response = await fetch(apiUrl, {
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    console.log("MEDIA DATA:", data);

    if (!data.success || !Array.isArray(data.media)) {
      return [];
    }

    return data.media.map((item) => ({
      id: item.id,
      filename: item.filename,
       url: `https://admin.sribalajistores.com/api/public/media/${item.id}`,
    }));
  } catch (error) {
    console.error("Gallery fetch error:", error);
    return [];
  }
}
