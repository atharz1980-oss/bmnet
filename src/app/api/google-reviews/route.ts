import { NextResponse } from "next/server";

export const revalidate = 3600;

interface GooglePlaceReview {
  name?: string;
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: { text?: string; languageCode?: string };
  originalText?: { text?: string; languageCode?: string };
  authorAttribution?: {
    displayName?: string;
    uri?: string;
    photoUri?: string;
  };
}

interface GooglePlaceResponse {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: GooglePlaceReview[];
}

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = process.env.GOOGLE_PLACE_ID?.trim();

  if (!apiKey || !placeId) {
    return NextResponse.json({ configured: false, reviews: [] });
  }

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=ar`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask":
            "rating,userRatingCount,googleMapsUri,reviews.rating,reviews.relativePublishTimeDescription,reviews.text,reviews.originalText,reviews.authorAttribution",
        },
        next: { revalidate: 3600 },
      },
    );

    if (!res.ok) {
      return NextResponse.json({ configured: false, reviews: [] });
    }

    const data = (await res.json()) as GooglePlaceResponse;
    const reviews = (data.reviews ?? [])
      .filter((r) => (r.rating ?? 5) >= 4 && (r.text?.text || r.originalText?.text))
      .map((r, idx) => {
        const author = r.authorAttribution?.displayName?.trim() || "عميل بيت المصور";
        const quote = (r.text?.text || r.originalText?.text || "").trim();
        return {
          id: `google-${idx}`,
          author,
          initial: author.charAt(0) || "ب",
          rating: r.rating ?? 5,
          relativeTime: r.relativePublishTimeDescription ?? "",
          quote,
          photoUri: r.authorAttribution?.photoUri,
        };
      });

    return NextResponse.json({
      configured: true,
      rating: data.rating ?? 4.9,
      userRatingCount: data.userRatingCount ?? reviews.length,
      googleMapsUri: data.googleMapsUri ?? null,
      reviews,
    });
  } catch {
    return NextResponse.json({ configured: false, reviews: [] });
  }
}
