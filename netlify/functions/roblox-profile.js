exports.handler = async (event) => {
  const headers = {
    "Content-Type": "application/json",
    "Cache-Control": "public, max-age=60, s-maxage=300",
  };
  const userId = event.queryStringParameters?.id || "";
  if (!/^\d{1,20}$/.test(userId)) {
    return { statusCode: 400, headers, body: JSON.stringify({ error: "Invalid Roblox user ID" }) };
  }

  const encodedUserId = encodeURIComponent(userId);
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);
  const fetchJson = async (url) => {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Roblox API request failed: ${response.status}`);
    return response.json();
  };

  try {
    const [user, followerData, friendData, thumbnailData] = await Promise.all([
      fetchJson(`https://users.roblox.com/v1/users/${encodedUserId}`),
      fetchJson(`https://friends.roblox.com/v1/users/${encodedUserId}/followers/count`),
      fetchJson(`https://friends.roblox.com/v1/users/${encodedUserId}/friends/count`),
      fetchJson(`https://thumbnails.roblox.com/v1/users/avatar?userIds=${encodedUserId}&size=150x150&format=Png&isCircular=false`),
    ]);
    const thumbnail = thumbnailData.data?.[0];
    if (String(user.id) !== userId || !user.name || !user.displayName
      || !Number.isSafeInteger(followerData.count) || followerData.count < 0
      || !Number.isSafeInteger(friendData.count) || friendData.count < 0
      || thumbnail?.state !== "Completed" || typeof thumbnail.imageUrl !== "string") {
      throw new Error("Roblox profile response is incomplete");
    }

    const avatarUrl = new URL(thumbnail.imageUrl);
    if (avatarUrl.protocol !== "https:" || !avatarUrl.hostname.endsWith(".rbxcdn.com")) {
      throw new Error("Roblox returned an unexpected avatar URL");
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        username: user.name,
        displayName: user.displayName,
        hasVerifiedBadge: user.hasVerifiedBadge === true,
        followers: followerData.count,
        friends: friendData.count,
        avatarUrl: avatarUrl.href,
      }),
    };
  } catch (error) {
    console.error("Roblox profile lookup failed:", error);
    return {
      statusCode: 502,
      headers,
      body: JSON.stringify({ error: "Unable to fetch Roblox profile" }),
    };
  } finally {
    clearTimeout(timeoutId);
  }
};
