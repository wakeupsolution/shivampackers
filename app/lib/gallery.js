// export async function getGalleryImages() {
//   try {
//     const apiUrl = process.env.MEDIA_API_URL;

//     if (!apiUrl) {
//       console.error("MEDIA_API_URL is missing");
//       return [];
//     }

//     const domain = process.env.NEXT_PUBLIC_WEBSITE_DOMAIN;
//     console.log("Website domain:", process.env.NEXT_PUBLIC_WEBSITE_DOMAIN);
//     if (!domain) {
//       console.error("Website domain is missing");
//       return [];
//     }

//     const response = await fetch(apiUrl, {
//       method: "GET",
//       headers: {
//         Origin: `https://${domain}`,
//       },
//       cache: "no-store",
//     });
// console.log("response",response)
//     if (!response.ok) {
//       throw new Error(`API error: ${response.status}`);
//     }

//     const data = await response.json();

//     if (!data.success || !Array.isArray(data.media)) {
//       return [];
//     }

//     return data.media.map((item) => ({
//       id: item.id,
//       filename: item.filename,
//       url: `https://access.wakeupsolution.in/api/public/media/${item.id}`,
//     }));
//   } catch (error) {
//     console.error("Gallery fetch error:", error);
//     return [];
//   }
// }



export async function getGalleryImages() {
  try {
    const apiUrl = process.env.MEDIA_API_URL;
    const domain = process.env.NEXT_PUBLIC_WEBSITE_DOMAIN;

    if (!apiUrl || !domain) {
      console.error("API URL or website domain missing");
      return [];
    }

    const response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        Origin: `https://${domain}`,
      },
      cache: "no-store",
    });

    const data = await response.json();

    console.log("API STATUS:", response.status);
    console.log("API DATA:", data);

    // Reject unregistered domains
    if (!response.ok || !data.success) {
      console.error("Website validation failed:", data.message);
      return [];
    }

    if (!Array.isArray(data.media)) {
      return [];
    }

    return data.media.map((item) => ({
      id: item.id,
      filename: item.filename,
      url: `https://access.wakeupsolution.in/api/public/media/${item.id}`
    }));

  } catch (error) {
    console.error("Gallery fetch error:", error);
    return [];
  }
}
