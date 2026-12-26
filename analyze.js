export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    try {
        const { prompt } = req.body || {};
        const apiKey = process.env.GEMINI_API_KEY;

        if (!prompt) {
            return res.status(400).json({ error: "Prompt is required." });
        }

        if (!apiKey) {
            return res.status(500).json({
                error: "Gemini API key is not configured."
            });
        }

        for (let attempt = 0; attempt < 3; attempt++) {
            try {
                const response = await fetch(
                    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            "x-goog-api-key": apiKey
                        },
                        body: JSON.stringify({
                            contents: [{
                                parts: [{ text: prompt }]
                            }],
                            generationConfig: {
                                maxOutputTokens: 2048
                            }
                        }),
                        signal: AbortSignal.timeout(60000)
                    }
                );

                const data = await response.json();

                if (response.ok) {
                    return res.status(200).json(data);
                }

                if (
                    (response.status === 429 ||
                     response.status === 503) &&
                    attempt < 2
                ) {
                    await new Promise(resolve =>
                        setTimeout(resolve, 2000 * (attempt + 1))
                    );
                    continue;
                }

                return res.status(response.status).json({
                    error: data.error?.message || "Gemini API failed."
                });

            } catch (error) {
                if (attempt === 2) {
                    return res.status(504).json({
                        error: "Gemini request timed out. Please try again."
                    });
                }

                await new Promise(resolve =>
                    setTimeout(resolve, 2000 * (attempt + 1))
                );
            }
        }

    } catch (error) {
        return res.status(500).json({
            error: "Backend error: " + error.message
        });
    }
}
