const { createHash } = require("node:crypto");
const { connectLambda, getStore } = require("@netlify/blobs");

const visitorIdPattern = /^[\da-f]{8}-([\da-f]{4}-){3}[\da-f]{12}$/i;
const responseHeaders = {
  "Cache-Control": "no-store",
  "Content-Type": "application/json; charset=utf-8",
  "X-Content-Type-Options": "nosniff",
};

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: { ...responseHeaders, Allow: "POST" },
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  const requestBody = event.isBase64Encoded
    ? Buffer.from(event.body || "", "base64").toString("utf8")
    : event.body || "";
  if (Buffer.byteLength(requestBody, "utf8") > 1024) {
    return {
      statusCode: 413,
      headers: responseHeaders,
      body: JSON.stringify({ error: "Request body is too large" }),
    };
  }

  let payload;
  try {
    payload = JSON.parse(requestBody);
  } catch {
    return {
      statusCode: 400,
      headers: responseHeaders,
      body: JSON.stringify({ error: "Invalid JSON request body" }),
    };
  }

  const visitorId = payload?.visitorId;
  if (typeof visitorId !== "string" || !visitorIdPattern.test(visitorId)) {
    return {
      statusCode: 400,
      headers: responseHeaders,
      body: JSON.stringify({ error: "Invalid visitor ID" }),
    };
  }

  try {
    const visitorHash = createHash("sha256").update(visitorId).digest("hex");
    connectLambda(event);
    const store = getStore("lyme-portfolio-views");
    await store.set(`visitor/${visitorHash}`, "1", { onlyIfNew: true });
    const { blobs } = await store.list({ prefix: "visitor/" });
    if (!Array.isArray(blobs)) {
      throw new Error("Netlify Blobs returned an invalid visitor list");
    }

    return {
      statusCode: 200,
      headers: responseHeaders,
      body: JSON.stringify({ count: blobs.length }),
    };
  } catch (error) {
    console.error("Visitor counter storage failed:", error);
    return {
      statusCode: 502,
      headers: responseHeaders,
      body: JSON.stringify({ error: "Unable to update visitor count" }),
    };
  }
};
