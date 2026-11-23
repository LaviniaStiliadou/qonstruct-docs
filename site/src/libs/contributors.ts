import { getConfig } from './config'
import { getData } from './data'

export interface Contributor {
  login: string
  name: string
  contributions: number
}

interface GitHubContributor {
  login: string
  type: string
  contributions: number
}

// An optional token (e.g. `GITHUB_TOKEN` in GitHub Actions) raises the GitHub API rate limit.
const headers: Record<string, string> = {
  Accept: 'application/vnd.github+json',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {})
}

let contributors: Promise<Contributor[]> | undefined

// Returns the contributors of the modeler repository: the pinned logins of `site/data/team.yml` first, then everyone
// else by number of contributions. If GitHub can't be reached, the logins from `team.yml` are used as a fallback so
// that the build doesn't fail.
export function getContributors(): Promise<Contributor[]> {
  contributors ??= loadContributors()

  return contributors
}

async function loadContributors(): Promise<Contributor[]> {
  const team = getData('team')
  const repo = new URL(getConfig().modeler_repo).pathname.replace(/^\/|\/$/g, '')

  let gitHubContributors: GitHubContributor[]

  try {
    gitHubContributors = await fetchJson<GitHubContributor[]>(
      `https://api.github.com/repos/${repo}/contributors?per_page=100`
    )
  } catch (error) {
    console.warn(`Failed to fetch the contributors of '${repo}', using site/data/team.yml instead.`, error)

    gitHubContributors = [...new Set([...team.pinned, ...Object.keys(team.names)])].map((login) => ({
      login,
      type: 'User',
      contributions: 0
    }))
  }

  const users = gitHubContributors.filter(
    (contributor) => contributor.type === 'User' && !team.exclude.includes(contributor.login)
  )

  const pinnedIndex = (login: string) => {
    const index = team.pinned.indexOf(login)

    return index === -1 ? Number.POSITIVE_INFINITY : index
  }

  users.sort(
    (a, b) => pinnedIndex(a.login) - pinnedIndex(b.login) || b.contributions - a.contributions
  )

  return Promise.all(
    users.map(async (user) => ({
      login: user.login,
      name: team.names[user.login] ?? (await fetchProfileName(user.login)) ?? user.login,
      contributions: user.contributions
    }))
  )
}

async function fetchProfileName(login: string): Promise<string | undefined> {
  try {
    const profile = await fetchJson<{ name: string | null }>(`https://api.github.com/users/${login}`)

    return profile.name ?? undefined
  } catch {
    return undefined
  }
}

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, { headers })

  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText} (${url})`)
  }

  return (await response.json()) as T
}
