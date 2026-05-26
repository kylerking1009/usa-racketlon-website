
  const { Octokit } = require("@octokit/rest");

  async function createGitHubRepo() {
    const octokit = new Octokit({
      auth: process.env.REPLIT_GITHUB_TOKEN || process.env.GITHUB_TOKEN || process.env.CONNECTORS_GITHUB_TOKEN
    });

    try {
      const { data: user } = await octokit.rest.users.getAuthenticated();
      console.log("Connected as:", user.login);
      
      const repoName = "usa-racketlon-website";
      
      try {
        const { data: repo } = await octokit.rest.repos.createForAuthenticatedUser({
          name: repoName,
          description: "USA Racketlon website - the official web presence for USA Racketlon",
          private: false,
          auto_init: false
        });
        console.log("Repository created:", repo.html_url);
        return repo.clone_url;
      } catch (err) {
        if (err.status === 422) {
          console.log("Repo may already exist, trying to get it...");
          const { data: repo } = await octokit.rest.repos.get({
            owner: user.login,
            repo: repoName
          });
          return repo.clone_url;
        }
        throw err;
      }
    } catch (error) {
      console.error("Error:", error.message);
      if (error.status) console.error("Status:", error.status);
    }
  }

  createGitHubRepo();
  