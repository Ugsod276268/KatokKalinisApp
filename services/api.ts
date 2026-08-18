const API_URL = "http://10.0.2.2:8000/api";

/*
|--------------------------------------------------------------------------
| API REQUEST
|--------------------------------------------------------------------------
*/

export async function apiRequest(
  endpoint: string,
  options: RequestInit = {}
) {
  try {
    const response = await fetch(
      `${API_URL}${endpoint}`,
      {
        ...options,

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",

          ...(options.headers || {}),
        },
      }
    );

    const text = await response.text();

    let data: any;

    try {
      data = JSON.parse(text);
    } catch {
      console.log(
        "Laravel returned:",
        text
      );

      throw new Error(
        "Laravel returned an invalid response."
      );
    }

    return data;

  } catch (error) {
    console.error(
      "API REQUEST ERROR:",
      error
    );

    throw error;
  }
}