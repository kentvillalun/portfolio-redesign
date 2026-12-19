import "server-only";

const query = `
    query ($username: String!) {
        user(login: $username) {
            contributionsCollection {
                contributionCalendar {
                    totalContributions
                    weeks {
                        contributionDays {
                            contributionCount
                            date
                        }
                    }
                }
            }
        }
    }
`;

export const getContributions = async (username) => {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    console.error("GitHub: GITHUB_TOKEN is missing");
    return null;
  }

  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ query, variables: { username } }),
      cache: "force-cache",
      next: { revalidate: 10800 },
    });

    if (!response.ok) {
      console.error("GitHub: request failed with status", response.status);
      return null;
    }

    const results = await response.json();
    if (results.errors) {
      console.error("GitHub: query error:", results.errors[0].message);
      return null;
    }

    return results.data.user;
  } catch (error) {
    console.error("GitHub: fetch crashed:", error);
    return null;
  }
};
