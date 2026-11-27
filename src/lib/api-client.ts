import { generateAuthToken, getAESKey, decryptData } from "./auth";

export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL || "https://college-predictor-api.creatifying.workers.dev").replace(/\/+$/, "");

/** Distinguish service failures from a successful prediction with zero matches. */
export async function requestPrediction<T>(type: "josaa" | "csab", payload: Record<string, unknown>): Promise<T[]> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30_000);
  try {
    const token = await generateAuthToken();
    const response = await fetch(`${API_BASE_URL}/api/predict/${type}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(payload),
      signal: controller.signal,
      cache: "no-store",
    });
    if (!response.ok) {
      if (response.status === 429) throw new Error("Too many requests. Please wait five minutes and try again.");
      if (response.status === 401 || response.status === 403) throw new Error("The service could not verify this request. Refresh the page and check your device clock.");
      if (response.status >= 500) throw new Error("The prediction service is temporarily unavailable. Please try again shortly.");
      throw new Error("Please check your details and enter whole-number ranks between 1 and 999,999.");
    }
    let data = await response.json() as { encrypted?: string; iv?: string; window?: string; results?: T[] };
    if (data.encrypted && data.iv && data.window) {
      try {
        data = JSON.parse(await decryptData(data.encrypted, data.iv, await getAESKey(data.window)));
      } catch {
        throw new Error("We couldn’t read the service response. Refresh the page and try again.");
      }
    }
    if (!Array.isArray(data.results)) throw new Error("The service returned an unexpected response. Please try again.");
    return data.results;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw new Error("The request took too long. Please check your connection and try again.");
    if (error instanceof TypeError) throw new Error("Couldn’t reach the prediction service. Check your connection and try again.");
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
