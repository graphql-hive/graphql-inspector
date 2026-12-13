import { availableCommands } from '../src/index';

describe('availableCommands', () => {
  test('lists audit so the ci binary registers it when @graphql-inspector/audit-command is installed', () => {
    expect(availableCommands).toContain('audit');
  });
});
