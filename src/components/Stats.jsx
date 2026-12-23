import React, { useEffect, useState } from 'react';
import { FiArrowUpRight, FiCode, FiGithub } from 'react-icons/fi';
import { GitHubCalendar } from 'react-github-calendar';
import ErrorBoundary from './ErrorBoundary';
import { PROFILE } from '../data/profile';
import { fetchJsonWithTimeout } from '../utils/security';

const CALENDAR_THEME = {
  dark: ['#1D2125', '#2F362C', '#4D5B45', '#768868', '#A3B18A'],
};

const MetricFigure = ({ label, value, loading }) => (
  <div className="pt-3 border-t border-border">
    {loading ? (
      <div className="h-8 w-16 rounded bg-bg-elevated mb-1.5" aria-hidden="true" />
    ) : (
      <p className="text-3xl font-medium text-ink-primary font-mono tracking-tight tabular-figures leading-none">
        {value}
      </p>
    )}
    <p className="text-xs text-ink-muted mt-2">{label}</p>
  </div>
);

const Stats = () => {
  const [githubState, setGithubState] = useState({ status: 'loading', data: null });
  const [leetcodeState, setLeetcodeState] = useState({ status: 'loading', data: null });

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHub() {
      try {
        const [profile, repos] = await Promise.all([
          fetchJsonWithTimeout(`https://api.github.com/users/${PROFILE.githubUsername}`, {
            timeoutMs: 8000,
            signal: controller.signal,
          }),
          fetchJsonWithTimeout(
            `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100`,
            { timeoutMs: 8000, signal: controller.signal }
          ),
        ]);

        if (typeof profile?.public_repos !== 'number' || !Array.isArray(repos)) {
          throw new Error('Invalid GitHub API response');
        }

        const totalStars = repos.reduce(
          (sum, repo) => sum + (typeof repo?.stargazers_count === 'number' ? repo.stargazers_count : 0),
          0
        );
        const nonForkRepos = repos.filter((repo) => repo && repo.fork === false).length;

        if (!controller.signal.aborted) {
          setGithubState({
            status: 'ready',
            data: {
              publicRepos: profile.public_repos,
              originalRepos: nonForkRepos,
              totalStars,
              starsPartial: profile.public_repos > 100,
            },
          });
        }
      } catch {
        if (!controller.signal.aborted) {
          setGithubState({ status: 'error', data: null });
        }
      }
    }

    async function loadLeetCode() {
      try {
        const [solvedResult, contestResult] = await Promise.allSettled([
          fetchJsonWithTimeout(
            `https://alfa-leetcode-api.onrender.com/${PROFILE.leetcodeUsername}/solved`,
            { timeoutMs: 10000, signal: controller.signal }
          ),
          fetchJsonWithTimeout(
            `https://alfa-leetcode-api.onrender.com/${PROFILE.leetcodeUsername}/contest`,
            { timeoutMs: 10000, signal: controller.signal }
          ),
        ]);

        const solved = solvedResult.status === 'fulfilled' ? solvedResult.value : null;
        const contest = contestResult.status === 'fulfilled' ? contestResult.value : null;

        const hasValidSolved =
          solved &&
          typeof solved.solvedProblem === 'number' &&
          typeof solved.easySolved === 'number' &&
          typeof solved.mediumSolved === 'number' &&
          typeof solved.hardSolved === 'number';

        const hasValidContest =
          contest && typeof contest.contestRating === 'number' && contest.contestRating > 0;

        if (!hasValidSolved && !hasValidContest) {
          throw new Error('LeetCode stats unavailable');
        }

        if (!controller.signal.aborted) {
          setLeetcodeState({
            status: 'ready',
            data: {
              solved: hasValidSolved ? solved.solvedProblem : null,
              easy: hasValidSolved ? solved.easySolved : null,
              medium: hasValidSolved ? solved.mediumSolved : null,
              hard: hasValidSolved ? solved.hardSolved : null,
              rating: hasValidContest ? Math.round(contest.contestRating) : null,
              contestsAttended:
                contest && typeof contest.contestAttend === 'number' ? contest.contestAttend : null,
            },
          });
        }
      } catch {
        if (!controller.signal.aborted) {
          setLeetcodeState({ status: 'error', data: null });
        }
      }
    }

    loadGitHub();
    loadLeetCode();

    return () => controller.abort();
  }, []);

  return (
    <section id="activity" className="section-band bg-bg-primary border-b border-border">
      <div className="container-shell">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="section-kicker mb-3">06 · Activity</p>
            <h2 className="section-title">GitHub and LeetCode</h2>
          </div>
          <p className="text-sm text-ink-secondary max-w-md leading-relaxed">
            Fetched live from public APIs. If an upstream source is unreachable, an unavailable
            notice is shown instead of fallback figures.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* GitHub */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2.5">
                <FiGithub size={16} className="text-ink-muted" aria-hidden="true" />
                <h3 className="text-base font-medium text-ink-primary">GitHub activity</h3>
                <span className="font-mono text-xs text-ink-muted">@{PROFILE.githubUsername}</span>
              </div>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary hover:text-accent transition-colors duration-150"
              >
                <span>Profile</span>
                <FiArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>

            {githubState.status === 'error' ? (
              <div
                role="status"
                className="p-5 rounded-card bg-bg-secondary border border-border text-sm text-ink-secondary mb-6"
              >
                Live GitHub metrics are temporarily unavailable. Use the profile link above for
                current repository counts.
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-6 mb-8">
                <MetricFigure
                  label="Public repos"
                  value={githubState.data?.publicRepos ?? '—'}
                  loading={githubState.status === 'loading'}
                />
                <MetricFigure
                  label="Original repos"
                  value={githubState.data?.originalRepos ?? '—'}
                  loading={githubState.status === 'loading'}
                />
                <MetricFigure
                  label={githubState.data?.starsPartial ? 'Stars (top 100)' : 'Total stars'}
                  value={githubState.data?.totalStars ?? '—'}
                  loading={githubState.status === 'loading'}
                />
              </div>
            )}

            <div className="portfolio-calendar p-5 rounded-card bg-bg-secondary border border-border overflow-x-auto">
              <ErrorBoundary
                fallback={
                  <p className="text-xs text-ink-muted">
                    Contribution calendar unavailable right now.
                  </p>
                }
              >
                <div className="min-w-fit">
                  <GitHubCalendar
                    username={PROFILE.githubUsername}
                    colorScheme="dark"
                    theme={CALENDAR_THEME}
                    blockSize={9}
                    blockMargin={3}
                    fontSize={11}
                  />
                </div>
              </ErrorBoundary>
            </div>
          </div>

          {/* LeetCode */}
          <div className="lg:col-span-4">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2.5">
                <FiCode size={16} className="text-ink-muted" aria-hidden="true" />
                <h3 className="text-base font-medium text-ink-primary">LeetCode</h3>
                <span className="font-mono text-xs text-ink-muted">@{PROFILE.leetcodeUsername}</span>
              </div>
              <a
                href={PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary hover:text-accent transition-colors duration-150"
              >
                <span>Profile</span>
                <FiArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>

            {leetcodeState.status === 'error' ? (
              <div
                role="status"
                className="p-5 rounded-card bg-bg-secondary border border-border text-sm text-ink-secondary"
              >
                Live LeetCode metrics are currently unavailable. Verified 50-day and 100-day
                badges appear in the Achievements section above.
              </div>
            ) : (
              <div className="space-y-8">
                <div className="grid grid-cols-2 gap-6">
                  <MetricFigure
                    label="Solved"
                    value={leetcodeState.data?.solved ?? '—'}
                    loading={leetcodeState.status === 'loading'}
                  />
                  <MetricFigure
                    label="Contest rating"
                    value={leetcodeState.data?.rating ?? '—'}
                    loading={leetcodeState.status === 'loading'}
                  />
                </div>

                {leetcodeState.status === 'loading' ? (
                  <div className="h-24 rounded-card bg-bg-secondary border border-border" aria-hidden="true" />
                ) : (
                  leetcodeState.data?.solved !== null && (
                    <dl className="divide-y divide-border border-t border-b border-border text-sm tabular-figures">
                      <div className="py-3 flex items-center justify-between">
                        <dt className="inline-flex items-center gap-2 text-ink-secondary">
                          <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
                          Easy
                        </dt>
                        <dd className="font-mono text-ink-primary">{leetcodeState.data.easy}</dd>
                      </div>
                      <div className="py-3 flex items-center justify-between">
                        <dt className="inline-flex items-center gap-2 text-ink-secondary">
                          <span className="w-2 h-2 rounded-full bg-tone-progress" aria-hidden="true" />
                          Medium
                        </dt>
                        <dd className="font-mono text-ink-primary">{leetcodeState.data.medium}</dd>
                      </div>
                      <div className="py-3 flex items-center justify-between">
                        <dt className="inline-flex items-center gap-2 text-ink-secondary">
                          <span className="w-2 h-2 rounded-full bg-tone-danger" aria-hidden="true" />
                          Hard
                        </dt>
                        <dd className="font-mono text-ink-primary">{leetcodeState.data.hard}</dd>
                      </div>
                      {typeof leetcodeState.data.contestsAttended === 'number' && (
                        <div className="py-3 flex items-center justify-between">
                          <dt className="text-ink-muted">Rated contests</dt>
                          <dd className="font-mono text-ink-secondary">
                            {leetcodeState.data.contestsAttended}
                          </dd>
                        </div>
                      )}
                    </dl>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
