import { describe, expect, it } from 'vitest';
import importTestedDesignSystem from './import-tested-design-system.js';
import render from './render.js';

const { Document } = await importTestedDesignSystem();

describe('Document', (): void => {
  it('should be a document', (): void => {
    const { getByRole } = render(<Document>Test content</Document>);
    const doc: HTMLElement = getByRole('document');

    expect(doc).toMatchTextContent('Test content');
  });

  it('should render a banner', (): void => {
    const { getByRole } = render(
      <Document banner="Test banner">Test content</Document>,
    );

    const banner: HTMLElement = getByRole('banner');

    expect(banner).toMatchTextContent('Test banner');
  });

  it('should render content info', (): void => {
    const { getByRole } = render(
      <Document contentInfo="Test content info">Test content</Document>,
    );

    const contentInfo: HTMLElement = getByRole('contentinfo');

    expect(contentInfo).toMatchTextContent('Test content info');
  });
});
