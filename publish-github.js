const { Octokit } = require("@octokit/rest");

async function publishToGitHub() {
  const token = process.env.REPLIT_GITHUB_TOKEN || process.env.GITHUB_TOKEN || process.env.CONNECTORS_GITHUB_TOKEN;
  
  if (!token) {
    console.error("No GitHub token found in environment variables.");
    console.error("Please make sure GitHub integration is connected.");
    process.exit(1);
  }

  const octokit = new Octokit({ auth: token });

  try {
    const { data: user } = await octokit.rest.users.getAuthenticated();
    console.log("Connected to GitHub as:", user.login);

    const repoName = "usa-racketlon-website";
    let repoUrl;

    try {
      const { data: repo } = await octokit.rest.repos.createForAuthenticatedUser({
        name: repoName,
        description: "USA Racketlon website - the official web presence for USA Racketlon",
        private: false,
        auto_init: false,
      });
      console.log("Created new repository:", repo.html_url);
      repoUrl = repo.clone_url;
    } catch (err) {
      if (err.status === 422 && err.message?.includes("name already exists")) {
        console.log("Repository already exists, using existing one.");
        const { data: repo } = await octokit.rest.repos.get({
          owner: user.login,
          repo: repoName,
        });
        repoUrl = repo.clone_url;
      } else {
        throw err;
      }
    }

    console.log("Repository URL:", repoUrl);
    console.log("\nNext steps:");
    console.log("1. Run: git remote add origin", repoUrl.replace("https://", `https://${user.login}:${token}@`));
    console.log("2. Run: git push -u origin main");
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

publishToGitHub();
