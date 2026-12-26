const config = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'chore',
        'refactor',
        'test',
        'docs',
        'style',
        'perf',
        'build',
        'ci',
        'content',
        'revert',
      ],
    ],
  },
};

export default config;
