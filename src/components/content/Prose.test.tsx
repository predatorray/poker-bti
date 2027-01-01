import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Block } from '../../content/types';
import { LangContext } from '../../i18n/useLangContext';
import { SupportedLanguages } from '../../i18n/translations.type';
import Prose from './Prose';

function renderProse(blocks: Block[], lang: SupportedLanguages = 'en') {
  return render(
    <MemoryRouter>
      <LangContext.Provider value={{ lang, setLang: () => {} }}>
        <Prose blocks={blocks} tint="#eee" />
      </LangContext.Provider>
    </MemoryRouter>,
  );
}

test('internal links stay in the language, external ones open a new tab', () => {
  renderProse(
    [
      {
        t: 'p',
        c: [
          { t: 'a', href: '/glossary/#outs', c: ['outs'] },
          ' ',
          { t: 'a', href: 'https://example.com/', c: ['elsewhere'] },
        ],
      },
    ],
    'zh',
  );
  const internal = screen.getByRole('link', { name: 'outs' });
  expect(internal).toHaveAttribute('href', '/zh/glossary/#outs');
  expect(internal).not.toHaveAttribute('target');
  expect(screen.getByRole('link', { name: 'elsewhere' })).toHaveAttribute('target', '_blank');
});

test('cards are announced by rank and suit', () => {
  renderProse([{ t: 'p', c: [{ t: 'cards', cards: ['As', '10h'] }] }]);
  expect(screen.getByRole('img', { name: 'A♠' })).toBeInTheDocument();
  expect(screen.getByRole('img', { name: '10♥' })).toBeInTheDocument();
});

test('the hand rankings widget lists all ten hands with their odds', () => {
  renderProse([{ t: 'widget', name: 'hand-rankings' }]);
  expect(screen.getAllByRole('row')).toHaveLength(11);
  expect(screen.getByText('1. Royal flush')).toBeInTheDocument();
  expect(screen.getByText('1 in 31,000')).toBeInTheDocument();
  expect(screen.getByText('43.8%')).toBeInTheDocument();
});
