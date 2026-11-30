import { archivePreviews } from '../../src/data/archive-previews';
import { projectArchive } from '../../src/data/site';

test.each(projectArchive)('$title has a registered archive preview', ({ title, peek }) => {
  expect(
    Object.hasOwn(archivePreviews, peek),
    `Set the peek field for "${title}" to an image key from src/data/archive-previews.ts.`,
  ).toBe(true);
});
