import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { SITE_VARIANTS } from '../src/config/variant.ts';
import { getAnalystLockedPreview } from '../src/components/analyst-locked-preview.ts';

describe('analyst-locked-preview', () => {
  it('provides a complete preview with 3 distinct samples for every variant', () => {
    for (const variant of SITE_VARIANTS) {
      const preview = getAnalystLockedPreview(variant);
      assert.ok(preview.headline.trim().length > 0, `${variant}: headline must be non-empty`);
      assert.ok(preview.summary.trim().length > 0, `${variant}: summary must be non-empty`);
      assert.equal(preview.capabilities.length, 3, `${variant}: expected 3 concise capability bullets`);
      assert.equal(preview.samples.length, 3, `${variant}: expected 3 sample briefs`);

      const ids = new Set(preview.samples.map((s) => s.id));
      assert.equal(ids.size, 3, `${variant}: sample ids must be unique`);

      for (const sample of preview.samples) {
        assert.ok(sample.tabLabel.trim().length > 0, `${variant}/${sample.id}: tabLabel required`);
        assert.ok(sample.question.trim().length > 0, `${variant}/${sample.id}: question required`);
        assert.ok(sample.sources.length >= 2, `${variant}/${sample.id}: at least 2 sources`);
        assert.ok(sample.sections.length >= 1, `${variant}/${sample.id}: at least 1 section`);
        assert.ok(sample.actions.length >= 1, `${variant}/${sample.id}: at least 1 action preview`);
      }
    }
  });

  it('falls back to the full variant preview for unknown variants', () => {
    assert.deepEqual(getAnalystLockedPreview('unknown-variant'), getAnalystLockedPreview('full'));
  });
});
